import { Request, Response } from "express";
import CreateCourseService from "./CreateCourseService";

export function createCourse(request: Request, response: Response) {
  CreateCourseService.execute({
    name: "NodeJs",
    educator: "Breno",
    duration: 10,
  });

  CreateCourseService.execute({
    name: "NextJs",
    educator: "João",
  });

  return response.send();
}
