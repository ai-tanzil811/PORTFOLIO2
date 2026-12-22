import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Mocking vitest globals for the cleanup test
afterEach(() => cleanup());
