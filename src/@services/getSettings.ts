import 'server-only';

import { unstable_cache } from "next/cache";

import type Settings from "@/@types/Settings";
import mock from "@/@mock/settings.json";

const getSettings = unstable_cache(
  async (): Promise<Settings> => {
    return mock as Settings;
  },
  ["settings"],
  {
    revalidate: 3600,
    tags: ["settings"],
  },
);

export default getSettings;
