import { BUSINESS_CONTACT } from "@mjt/shared";

import { defaultWhatsAppUrl, dialUrl, normalizePhone, whatsappUrl } from "./contact";

describe("contact link builders", () => {
  it("normalises any displayed formatting to 10 digits", () => {
    expect(normalizePhone("+91 97982 46752")).toBe("9798246752");
    expect(normalizePhone("97982-46752")).toBe("9798246752");
  });

  it("builds an Indian tel: URL from a formatted value", () => {
    expect(dialUrl("+91 99054 01595")).toBe("tel:+919905401595");
  });

  it("builds wa.me URLs against the confirmed primary number (D-19)", () => {
    expect(whatsappUrl()).toBe("https://wa.me/919798246752");
    expect(whatsappUrl(BUSINESS_CONTACT.phones[1] as string)).toBe("https://wa.me/919905401595");
  });

  it("encodes the prefilled message", () => {
    const url = whatsappUrl("9798246752", "Need 100 bags of cement");
    expect(url).toBe("https://wa.me/919798246752?text=Need%20100%20bags%20of%20cement");
  });

  it("default opener greets the shop by name", () => {
    expect(defaultWhatsAppUrl()).toContain("Hello%20Maa%20Jagdamba%20Traders");
  });
});
