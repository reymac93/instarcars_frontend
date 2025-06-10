const Consts = {
  COPYRIGHT: "© 2025 instacars, inc. All rights reserved",
  ScreenWidths: {
    Mobile: 540,
    Tablet: 640,
    XLargeDesktop: 1280,
    Details: 1536,
  },
  ChatWidths: {
    Mobile: "90vw",
    Tablet: 581,
    Desktop: "708px",
    LargeDesktop: "740px",
    XLargeDesktop: 793.39,
  },
};

export const { COPYRIGHT, ScreenWidths, ChatWidths } = Consts;

export type Car = {
  _id: string;
  badge: {
    badgeType: string;
    marketValue: string;
    marketDiff: number;
    msrpValue: number;
  };
  carfax: string;
  created_date: string;
  dealScore: number;
  dealer: {
    name: string;
    imgUrl: string[];
    phone: string;
    address: string;
  };
  dealerLocation: {
    type: string;
    coordinates: [number, number];
  };
  dealerLocationDetails: {
    AddressNumber: string;
    Country: string;
    Geometry: {
      Point: [number, number];
    };
    Interpolated: boolean;
    Label: string;
    Municipality: string;
    PostalCode: string;
    Region: string;
    Street: string;
    SubRegion: string | null;
  };
  desc: string;
  features: string[];
  location: {
    city: string;
    province: string;
  };
  media: {
    images: string[];
  };
  mileageStatus: string;
  name: string;
  price: number;
  sellerType: string;
  specs: {
    kilometres: number;
    status: string;
    trim: string;
    "body-type": string;
    engine: string;
    cylinder: number;
    transmission: string;
    drivetrain: string;
    "stock-number": string;
    "exterior-colour": string | null;
    "interior-colour": string | null;
    passengers: string;
    doors: number;
    "fuel-type": string;
    "city-fuel-economy": number | null;
    "hwy-fuel-economy": number | null;
  };
  updated_date: string;
  url: string;
  vehicle: {
    make: string;
    model: string;
  };
  vehicleAge: number;
  year: number;
};

export type MessageProps = {
  role: "user" | "assistant" | "code";
  text: any;
  consecutiveAssistantMessages: number;
};
