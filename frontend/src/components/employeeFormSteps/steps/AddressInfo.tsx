import { FormInput, FormTextarea, FormSelect } from "../../common/fields";

const countryOptions = [
  { label: "India", value: "India" },
  { label: "United States", value: "United States" },
  { label: "United Kingdom", value: "United Kingdom" },
  { label: "Canada", value: "Canada" },
  { label: "Australia", value: "Australia" },
];

const stateOptions = [
  { label: "Madhya Pradesh", value: "Madhya Pradesh" },
  { label: "Maharashtra", value: "Maharashtra" },
  { label: "Rajasthan", value: "Rajasthan" },
  { label: "Gujarat", value: "Gujarat" },
  { label: "Uttar Pradesh", value: "Uttar Pradesh" },
];

const AddressInfo = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Address Information
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Provide your current residential address.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <FormTextarea
            name="address"
            label="Residential Address"
            placeholder="Enter your complete address"
            required
          />
        </div>

        <FormSelect
          name="country"
          label="Country"
          placeholder="Select country"
          options={countryOptions}
          required
        />

        <FormSelect
          name="state"
          label="State"
          placeholder="Select state"
          options={stateOptions}
          required
        />

        <FormInput
          name="city"
          label="City"
          placeholder="Enter your city"
          required
        />

        <FormInput
          name="pincode"
          label="PIN Code"
          placeholder="Enter 6-digit PIN code"
          required
        />
      </div>
    </div>
  );
};

export default AddressInfo;
