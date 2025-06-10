import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;
const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
export const createChatId = async () => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chats`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json", // optional but recommended
      },
    });
    return await response.json();
  } catch (error) {
    return null; // or throw error to be handled by caller
  }
};

// POST  /car-detils
// book-appointment/:id
export const getFilteredCars = async filters => {
  // condition,transmission,fuel_type,drivetrain,body_type,seller_type,min_ear,max_year,doors,color
  const filter = Object.entries(filters)
    .map(([key, value]) => {
      if (typeof value === "object" && !Array.isArray(value)) {
        // Handle range filters like year
        // if (value.min || value.max) {
        //   return `${key}_min=${value.min}&${key}_max=${value.max}`;
        // }
        // Handle boolean filters like transmission, fuelType, etc.
        return Object.entries(value)
          .filter(([subKey, isChecked]) => isChecked)
          .map(([subKey]) => `${key}=${subKey}`)
          .join("&");
      } else if (Array.isArray(value)) {
        // Handle array filters like exteriorColors
        return value
          .filter(color => color.isChecked)
          .map(color => `${key}=${color.item}`)
          .join("&");
      }
      return "";
    })
    .filter(Boolean)
    .join("&");

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/filtering/cars?${filter}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.json();

};

export const getCarDetails = async id => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/detailed/${id}`);
  if (response.status === 405) {
    throw new Error("Vehicle not found");
  }
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const bookAppointment = async (id, data) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/book-appointment/${id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(data),
  });
  return response;
};

export const submitForm = async (data: any) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/forms`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(data),
  });
  return response;
};

export const getFacets = async (filters: any) => {
  return {
    num_found: 542761,
    listings: [],
    facets: {
      condition: [
        {
          item: "New",
          count: 2102,
        },
        {
          item: "Used",
          count: 542761,
        },
        {
          item: "Certified pre-owned",
          count: 100,
        },
      ],
      kilometers: [
        {
          item: "All",
          count: 542761,
        },
        {
          item: "10,000",
          count: 2102,
        },
        {
          item: "20,000",
          count: 41102,
        },
      ],
      seller_type: [
        {
          item: "Dealer",
          count: 57870,
        },
        {
          item: "Private",
          count: 7870,
        },
      ],
      transmission: [
        {
          item: "Automatic",
          count: 470409,
        },

        {
          item: "Manual",
          count: 14082,
        },
      ],
      fuel_type: [
        {
          item: "Electric",
          count: 38289,
        },
        {
          item: "Diesel",
          count: 25062,
        },

        {
          item: "Gas",
          count: 57870,
        },
        {
          item: "Hybrid",
          count: 57870,
        },
        {
          item: "Othehr",
          count: 7870,
        },
      ],
      drivetrain: [
        {
          item: "Four-wheel drive",
          count: 417477,
        },
        {
          item: "(AWD) all-wheel drive",
          count: 98182,
        },
        {
          item: "(FWD) front-wheel drive",
          count: 210,
        },
        {
          item: "(RWD) rear-wheel drive",
          count: 210,
        },
        {
          item: "Other",
          count: 210,
        },
      ],
      body_type: [
        {
          item: "Sedan",
          count: 64446,
        },
        {
          item: "SUV",
          count: 292930,
        },
        {
          item: "Sports car",
          count: 8395,
        },

        {
          item: "Convertible",
          count: 4978,
        },
        {
          item: "Van",
          count: 11033,
        },
        {
          item: "Hatchback",
          count: 25612,
        },
        {
          item: "Pickup Truck",
          count: 118282,
        },

        {
          item: "Wagon",
          count: 1032,
        },
        {
          item: "Other",
          count: 210,
        },
      ],
      year: [
        {
          item: "Newest",
          count: 123021,
        },
        {
          item: "2025",
          count: 114346,
        },
        {
          item: "2024",
          count: 206858,
        },

        {
          item: "2023",
          count: 33672,
        },
        {
          item: "2022",
          count: 29790,
        },
        {
          item: "2021",
          count: 28096,
        },
        {
          item: "2020",
          count: 21796,
        },
        {
          item: "2019",
          count: 21045,
        },
        {
          item: "2018",
          count: 18198,
        },
        {
          item: "2017",
          count: 16380,
        },
        {
          item: "2016",
          count: 12346,
        },
        {
          item: "2015",
          count: 10177,
        },
      ],
      doors: [
        {
          item: "2/3 doors",
          count: 7234,
        },
        {
          item: "4/5 doors",
          count: 47336,
        },
      ],
      exterior_color: [
        {
          item: "Black",
          count: 99860,
        },
        {
          item: "Grey",
          count: 98742,
        },
        {
          item: "Beige",
          count: 56676,
        },
        {
          item: "Brown",
          count: 32292,
        },
        {
          item: "Red",
          count: 25373,
        },
        {
          item: "Green",
          count: 23236,
        },
        {
          item: "Blue",
          count: 7505,
        },
        {
          item: "Purple",
          count: 5281,
        },
        {
          item: "Gold",
          count: 4300,
        },
        {
          item: "White",
          count: 3926,
        },
        {
          item: "Orange",
          count: 3675,
        },
        {
          item: "Silver",
          count: 3530,
        },
        {
          item: "Yellow",
          count: 2568,
        },
        {
          item: "Other",
          count: 2507,
        },
      ],
    },
  };
};

export const verifyToken = async (token: string) => {
  try {
    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/verify`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (res.data.success) {
      return true;
    } else {
      localStorage.removeItem("token");
      return false;
    }
  } catch (err) {
    localStorage.removeItem("token");
    return false;
  }
}

export const axiosInstance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}`, // your API base
  headers: {
    Authorization: token ? `Bearer ${token}` : "",
    "Content-Type": "application/json",
  },
});

export default axiosInstance;