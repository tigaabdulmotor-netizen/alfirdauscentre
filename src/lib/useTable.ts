import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "./supabase";

export function useTable<T>(table: string, select = "*", order = "created_at") {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from(table).select(select).order(order, { ascending: false });
    if (error) toast.error(error.message);
    else setRows((data ?? []) as unknown as T[]);
    setLoading(false);
  }, [table, select, order]);

  useEffect(() => {
    load();
  }, [load]);

  return { rows, loading, reload: load };
}
