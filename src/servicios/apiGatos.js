import axios from "axios"

const API_URL = "https://api.thecatapi.com/v1/images/search"

export const getCats = async (limit = 12) => {
  const response = await axios.get(API_URL, {
    params: { limit }
  })
  return response.data
}