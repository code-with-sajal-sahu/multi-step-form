import { useCallback, useEffect, useRef, useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import axios from "axios";

import type { EmployeeFormData } from "@/schemas/employee.schema";
import { employeeDefaultValues } from "@/config/employeeDefaultValues";

import {
  getEmployeeDraftData,
  type EmployeeDraftFormData,
} from "@/utils/employeeDraft.utils";

import {
  createEmployeeDraft,
  getEmployeeDraft,
  updateEmployeeDraft,
} from "@/services/employeeDraft.service";

type DraftStatus = "loading" | "ready" | "error";

type DraftSaveStatus = "idle" | "saving" | "saved" | "error";

interface UseEmployeeDraftProps {
  methods: UseFormReturn<EmployeeFormData>;
  activeStep: number;
  setActiveStep: (step: number) => void;
}

interface DraftInitialization {
  formData: EmployeeDraftFormData;
  currentStep: number;
  revision: number;
}

export const useEmployeeDraft = ({
  methods,
  activeStep,
  setActiveStep,
}: UseEmployeeDraftProps) => {
  const [status, setStatus] = useState<DraftStatus>("loading");
  const [isInitialized, setIsInitialized] = useState(false);
  const [saveStatus, setSaveStatus] = useState<DraftSaveStatus>("idle");

  const initializationPromise =
    useRef<Promise<DraftInitialization | null> | null>(null);
  const revisionRef = useRef<number | null>(null);
  const saveQueueRef = useRef<Promise<void>>(Promise.resolve());
  const previousStepRef = useRef<number | null>(null);

  const saveDraftWithRetry = useCallback(
    async (formData: EmployeeDraftFormData, currentStep: number) => {
      let attempt = 0;
      const maxRetries = 3;

      while (true) {
        try {
          if (revisionRef.current === null) return;

          setSaveStatus("saving");

          const response = await updateEmployeeDraft({
            formData,
            currentStep,
            revision: revisionRef.current,
          });

          revisionRef.current = response.data.revision;

          setSaveStatus("saved");

          return;
        } catch (error) {
          const retryable =
            axios.isAxiosError(error) &&
            (!error.response || error.response.status >= 500);

          if (!retryable || attempt >= maxRetries) {
            throw error;
          }

          const delay = 1000 * 2 ** attempt;

          await new Promise((resolve) => setTimeout(resolve, delay));

          attempt++;
        }
      }
    },
    [],
  );

  useEffect(() => {
    let isMounted = true;

    const initializeDraft = async (): Promise<DraftInitialization | null> => {
      try {
        const draft = await getEmployeeDraft();

        return {
          formData: draft.data.formData,
          currentStep: draft.data.currentStep,
          revision: draft.data.revision,
        };
      } catch (error) {
        if (
          axios.isAxiosError(error) &&
          [401, 404].includes(error.response?.status ?? 0)
        ) {
          const response = await createEmployeeDraft({
            formData: getEmployeeDraftData(methods.getValues()),
            currentStep: 1,
          });

          return {
            formData: getEmployeeDraftData(methods.getValues()),
            currentStep: 1,
            revision: response.data.revision,
          };
        }

        throw error;
      }
    };

    if (!initializationPromise.current) {
      initializationPromise.current = initializeDraft();
    }

    initializationPromise.current
      .then((draft) => {
        if (!isMounted) return;

        if (draft) {
          revisionRef.current = draft.revision;

          methods.reset({
            ...employeeDefaultValues,
            ...draft.formData,
          });

          setActiveStep(draft.currentStep - (draft.currentStep === 7 ? 2 : 1));
        }

        setIsInitialized(true);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Draft initialization failed:", error);

        if (isMounted) {
          setStatus("error");
        }
      });

    return () => {
      isMounted = false;
    };
  }, [methods, setActiveStep]);

  useEffect(() => {
    if (!isInitialized || status !== "ready") return;

    let timer: ReturnType<typeof setTimeout>;

    const subscription = methods.watch((values) => {
      clearTimeout(timer);

      timer = setTimeout(() => {
        const formData = getEmployeeDraftData(values as EmployeeFormData);

        saveQueueRef.current = saveQueueRef.current
          .catch(() => undefined)
          .then(async () => {
            // // Auto-save draft normally without retry
            // if (revisionRef.current === null) return;

            // setSaveStatus("saving");

            // const response = await updateEmployeeDraft({
            //   formData,
            //   currentStep: activeStep + 1,
            //   revision: revisionRef.current,
            // });

            // revisionRef.current = response.data.revision;

            // setSaveStatus("saved");

            // Auto-save draft with delay
            await saveDraftWithRetry(formData, activeStep + 1);
          })
          .catch((error) => {
            console.error("Draft autosave failed:", error);
            setSaveStatus("error");
          });
      }, 2000);
    });

    return () => {
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, [isInitialized, status, methods, activeStep, saveDraftWithRetry]);

  useEffect(() => {
    if (!isInitialized || status !== "ready") return;

    // Skip the initial execution.
    if (previousStepRef.current === null) {
      previousStepRef.current = activeStep;
      return;
    }

    // No need to save if the step hasn't changed.
    if (previousStepRef.current === activeStep) return;

    previousStepRef.current = activeStep;

    const formData = getEmployeeDraftData(methods.getValues());

    saveQueueRef.current = saveQueueRef.current
      .catch(() => undefined)
      .then(async () => {
        if (revisionRef.current === null) return;

        setSaveStatus("saving");

        const response = await updateEmployeeDraft({
          formData,
          currentStep: activeStep + 1,
          revision: revisionRef.current,
        });

        revisionRef.current = response.data.revision;

        setSaveStatus("saved");
      })
      .catch((error) => {
        console.error("Draft step save failed:", error);
        setSaveStatus("error");
      });
  }, [activeStep, isInitialized, status, methods]);

  return {
    status,
    isInitialized,
    saveStatus,
  };
};
