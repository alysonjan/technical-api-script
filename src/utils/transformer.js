const normalizeUser = (userData) => {
  if (!userData || typeof userData !== "object") {
    return null;
  }

  const UNKNOWN = "N/A";
  const rawPhone = userData.phone || "";
  let phoneNumber = rawPhone;
  let extension = null;

  const extensionMatch = rawPhone.match(/x(\d+)|ext\s*(\d+)/i);

  if (extensionMatch) {
    extension = extensionMatch[1] || extensionMatch[2];
    phoneNumber = rawPhone.replace(/x(\d+)|ext\s*(\d+)/i, "").trim();
  } else {
    phoneNumber = rawPhone;
  }
  const cleanPhone = phoneNumber.replace(/[^\d+]/g, "");

  const tenDigits = cleanPhone?.match(/\d{10}/);
  let displayPhone = cleanPhone || UNKNOWN;

  if (tenDigits) {
    displayPhone = tenDigits[0].replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
  }

  const rawWebsite = userData.website || "";
  let normalizedWebsite = UNKNOWN;

  if (rawWebsite.trim()) {
    let url = rawWebsite;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = `https://${url}`;
    }
    if (url.endsWith("/") && url.length > 1) {
      url = url.slice(0, -1);
    }
    normalizedWebsite = url;
  }

  const normalized = {
    userId: userData.id ?? UNKNOWN,
    fullName: userData.name ?? UNKNOWN,
    username: userData.username ?? UNKNOWN,
    email: userData.email?.toLowerCase() ?? UNKNOWN,
    phoneNumber: displayPhone,
    extension: extension ? Number(extension) : UNKNOWN,
    address: {
      street: userData.address?.street ?? UNKNOWN,
      city: userData.address?.city ?? UNKNOWN,
      zipcode: userData.address?.zipcode ?? UNKNOWN,
    },
    companyName: userData.company?.name ?? UNKNOWN,
    website: normalizedWebsite,
  };

  return normalized;
};

const transformData = (data) => {
  if (!Array.isArray(data)) {
    console.error("Transformation Error: Expected an array of users.");
    return [];
  }
  return data.map(normalizeUser).filter((user) => user !== null);
};

module.exports = {
  normalizeUser,
  transformData,
};
