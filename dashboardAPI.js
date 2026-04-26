import axios from "axios";
import { OPEN_METEO_URL } from "../../utils/constants";

export const getWeatherDataAPI = async () => {
  const res = await axios.get(OPEN_METEO_URL);
  return res.data;
};