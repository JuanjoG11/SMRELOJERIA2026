/* =========================================================
   S.M. RELOJERÍA — SUPABASE NATIVE REST & STORAGE CLIENT
   (Sin dependencias externas ni bloqueo de Tracking Prevention)
   ========================================================= */

const SUPABASE_URL = "https://prggqafozvaprppeyago.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InByZ2dxYWZvenZhcHJwcGV5YWdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMTc2NDAsImV4cCI6MjExMTc5MzY0MH0.GTrHASPKYQlnEEx4PMLiVmVKacaVfbxF7a7g5zkcKG8";

function sbHeaders(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    ...extra
  };
}

function getSupabaseClient() {
  return {
    from(table) {
      return {
        select(cols = "*") {
          const filters = [];
          const orders = [];
          const queryBuilder = {
            eq(col, val) {
              filters.push(`${encodeURIComponent(col)}=eq.${encodeURIComponent(val)}`);
              return queryBuilder;
            },
            order(col, opts = { ascending: true }) {
              orders.push(`${encodeURIComponent(col)}.${opts.ascending ? "asc" : "desc"}`);
              return queryBuilder;
            },
            async then(resolve) {
              try {
                const params = [`select=${encodeURIComponent(cols)}`, ...filters];
                if (orders.length) params.push(`order=${orders.join(",")}`);
                const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${params.join("&")}`, {
                  headers: sbHeaders()
                });
                const json = await res.json();
                if (!res.ok) {
                  resolve({ data: null, error: { message: json?.message || `HTTP ${res.status}` } });
                } else {
                  resolve({ data: json, error: null });
                }
              } catch (err) {
                resolve({ data: null, error: { message: err.message } });
              }
            }
          };
          return queryBuilder;
        },

        async insert(payload) {
          try {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
              method: "POST",
              headers: sbHeaders({
                "Content-Type": "application/json",
                Prefer: "return=representation"
              }),
              body: JSON.stringify(payload)
            });
            const json = await res.json();
            if (!res.ok) return { data: null, error: { message: json?.message || `HTTP ${res.status}` } };
            return { data: json, error: null };
          } catch (err) {
            return { data: null, error: { message: err.message } };
          }
        },

        update(payload) {
          return {
            async eq(col, val) {
              try {
                const res = await fetch(
                  `${SUPABASE_URL}/rest/v1/${table}?${encodeURIComponent(col)}=eq.${encodeURIComponent(val)}`,
                  {
                    method: "PATCH",
                    headers: sbHeaders({
                      "Content-Type": "application/json",
                      Prefer: "return=representation"
                    }),
                    body: JSON.stringify(payload)
                  }
                );
                const json = await res.json();
                if (!res.ok) return { data: null, error: { message: json?.message || `HTTP ${res.status}` } };
                return { data: json, error: null };
              } catch (err) {
                return { data: null, error: { message: err.message } };
              }
            }
          };
        },

        delete() {
          return {
            async eq(col, val) {
              try {
                const res = await fetch(
                  `${SUPABASE_URL}/rest/v1/${table}?${encodeURIComponent(col)}=eq.${encodeURIComponent(val)}`,
                  {
                    method: "DELETE",
                    headers: sbHeaders()
                  }
                );
                if (!res.ok) {
                  const json = await res.json().catch(() => ({}));
                  return { error: { message: json?.message || `HTTP ${res.status}` } };
                }
                return { error: null };
              } catch (err) {
                return { error: { message: err.message } };
              }
            }
          };
        }
      };
    },

    storage: {
      from(bucket) {
        return {
          async upload(path, file, opts = {}) {
            try {
              const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${bucket}/${path}`, {
                method: "POST",
                headers: sbHeaders({
                  "x-upsert": opts.upsert ? "true" : "false",
                  "Content-Type": file.type || "application/octet-stream"
                }),
                body: file
              });
              const json = await res.json().catch(() => ({}));
              if (!res.ok) return { data: null, error: { message: json?.message || `HTTP ${res.status}` } };
              return { data: json, error: null };
            } catch (err) {
              return { data: null, error: { message: err.message } };
            }
          },
          getPublicUrl(path) {
            return {
              data: {
                publicUrl: `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}`
              }
            };
          }
        };
      }
    }
  };
}
