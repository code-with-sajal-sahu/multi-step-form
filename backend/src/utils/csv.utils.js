const sanitizeCsvValue = (value) => {
  if (value === null || value === undefined) {
    return "";
  }

  let stringValue;

  if (value instanceof Date) {
    stringValue = value.toISOString();
  } else {
    stringValue = String(value);
  }

  // Prevent spreadsheet formula injection.
  if (/^[\u0000-\u0020]*[=+\-@]/.test(stringValue)) {
    stringValue = `'${stringValue}`;
  }

  return stringValue;
};

export const escapeCsvValue = (value) => {
  const sanitizedValue = sanitizeCsvValue(value);

  return `"${sanitizedValue.replace(/"/g, '""')}"`;
};

export const convertToCsvRow = (values) => {
  return values.map(escapeCsvValue).join(",") + "\r\n";
};
