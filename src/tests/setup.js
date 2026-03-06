// import { expect, afterEach } from "vitest";
// import { cleanup } from "@testing-library/react";
// import * as matchers from '@testing-library/jest-dom/matchers';

// expect.extend(matchers);

// afterEach(() => {
//     cleanup();
// });

import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
    cleanup();
});