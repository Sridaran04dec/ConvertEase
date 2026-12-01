import { useCallback, useRef, useState } from "react";
import toast from "react-hot-toast";

/** Handles idle -> converting -> done / error for any tool. */
export default function useConvert() {
  const [status, setStatus] = useState("idle"); // idle | converting | done | error
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const controllerRef = useRef(null);

  const run = useCallback(async (task) => {
    const controller = new AbortController();
    controllerRef.current = controller;
    setStatus("converting");
    setProgress(0);
    setMessage("Starting…");
    setError("");
    setResult(null);
    try {
      const res = await task((p, msg) => {
        if (controller.signal.aborted) return;
        setProgress(p);
        if (msg) setMessage(msg);
      }, controller.signal);
      if (controller.signal.aborted) return;
      setResult(res);
      setStatus("done");
      toast.success("Conversion finished");
    } catch (e) {
      if (e.message === "cancelled" || controller.signal.aborted) {
        setStatus("idle");
        return;
      }
      console.error(e);
      setError(e.message || "Something went wrong.");
      setStatus("error");
      toast.error(e.message || "Something went wrong.");
    }
  }, []);

  const cancel = useCallback(() => {
    controllerRef.current?.abort();
    setStatus("idle");
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setProgress(0);
    setResult(null);
    setError("");
  }, []);

  return { status, progress, message, result, error, run, cancel, reset };
}
