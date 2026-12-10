import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vzcmqxhmjhcskeideldq.supabase.co";

const supabaseKey = "sb_publishable_Fpi6d-SFaUZA94EK8cRqOg_Daza3YNA";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);