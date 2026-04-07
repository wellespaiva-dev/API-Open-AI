import { CarsRepository } from "./cars.repository.js";
import type { CreateCarInput, SearchRequestInput } from "./cars.schema.js";
import { AiSearchAgentService } from "./search/ai-search-agent.service.js";

export class CarsService {
  constructor(
    private readonly repository: CarsRepository,
    private readonly searchAgent: AiSearchAgentService,
  ) {}

  async createCar(data: CreateCarInput) {
    const newCar = await this.repository.createCar(data);
    return newCar;
  }

  async searchCar(query: SearchRequestInput) {
    const result = await this.searchAgent.run(query.search);

    return result;
  }
}
