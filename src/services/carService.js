import axios from "axios";

export const getCarModels = async () => {
  const res = await axios.get(
    "https://server.rentalmobilosborn.com/api/v1/car-models/public"
  );
  return res.data.data;
};

export const getCarDetail = async (slug) => {
  const res = await axios.get(
    `https://server.rentalmobilosborn.com/api/v1/car-models/public/${slug}`
  );
  return res.data.data;
};