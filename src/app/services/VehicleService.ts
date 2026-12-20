import axios from "axios";
import { serverApi } from "../../lib/config";
import { Vehicle } from "../../lib/types/vehicle";

class VehicleService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async getVehicles(): Promise<Vehicle[]> {
    try {
      const url = this.path + "/vehicle/all";
      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, getVehicles:", err);
      throw err;
    }
  }
}

export default VehicleService;
