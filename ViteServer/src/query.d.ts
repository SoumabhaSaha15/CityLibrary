/// <reference types="vite/client" />
import "@tanstack/react-query";
import { AxiosError } from "axios";
import { ZodError } from "zod";
declare module "@tanstack/react-query" {
  interface Register {
    defaultError: AxiosError | ZodError;
  }
}
