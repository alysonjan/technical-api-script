const { normalizeUser, transformData } = require("../utils/transformer");

const VALID_USER_INPUT = {
  id: 101,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  address: {
    street: "Kulas Light",
    city: "Gwenborough",
    zipcode: "92998-3874",
  },
  phone: "477-935-8478 x6430",
  website: "hildegard.org/",
  company: {
    name: "Romaguera-Crona",
    catchPhrase: "Multi-layered client-server neural-net",
  },
};

const MISSING_FIELDS_INPUT = {
  id: 202,
  name: "Jane Doe",
  email: null,
  username: undefined,
  address: {
    zipcode: "12345",
  },
  phone: "404",
  company: null,
  website: "  ",
};

describe("Data Transformation Logic", () => {
  test("should correctly transform, format, and normalize a valid user object", () => {
    const result = normalizeUser(VALID_USER_INPUT);

    expect(result).toHaveProperty("userId", 101);
    expect(result.fullName).toBe("Leanne Graham");
    expect(result.username).toBe("Bret");
    expect(result.email).toBe("sincere@april.biz");
    expect(result.phoneNumber).toBe("(477) 935-8478");
    expect(result.extension).toBe(6430);
    expect(result.website).toBe("https://hildegard.org");
    expect(result.companyName).toBe("Romaguera-Crona");
  });

  test('should correctly substitute "N/A" for missing or invalid fields', () => {
    const result = normalizeUser(MISSING_FIELDS_INPUT);

    expect(result.userId).toBe(202);
    expect(result.fullName).toBe("Jane Doe");
    expect(result.email).toBe("N/A");
    expect(result.username).toBe("N/A");
    expect(result.address.city).toBe("N/A");
    expect(result.companyName).toBe("N/A");
    expect(result.phoneNumber).toBe("404");
    expect(result.extension).toBe("N/A");
    expect(result.website).toBe("N/A");
  });

  test("should return an empty array for invalid input to transformData and filter out bad users", () => {
    expect(transformData(null)).toEqual([]);
    expect(transformData({})).toEqual([]);
    expect(transformData("a string")).toEqual([]);

    const messyArray = [
      VALID_USER_INPUT,
      null,
      MISSING_FIELDS_INPUT,
      { not: "a user" },
    ];
    const result = transformData(messyArray);

    expect(result).toHaveLength(3);
    expect(result[0].userId).toBe(101);
    expect(result[1].userId).toBe(202);
    expect(result[2].userId).toBe("N/A");
  });
});
