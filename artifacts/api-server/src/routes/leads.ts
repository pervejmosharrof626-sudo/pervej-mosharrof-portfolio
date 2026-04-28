import { Router, type IRouter } from "express";
import { ZodError } from "zod";
import {
  SubmitContactBody,
  SubmitContactResponse,
  SubmitAuditBody,
  SubmitAuditResponse,
} from "@workspace/api-zod";
import { sendContactEmail, sendAuditEmail } from "../lib/email";

const router: IRouter = Router();

router.post("/leads/contact", async (req, res) => {
  try {
    const data = SubmitContactBody.parse(req.body);
    await sendContactEmail(data);
    const body = SubmitContactResponse.parse({ ok: true });
    res.json(body);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.issues[0]?.message ?? "Invalid request" });
      return;
    }
    req.log.error({ err }, "Failed to handle contact submission");
    res.status(500).json({ error: "Could not send your message. Please try again." });
  }
});

router.post("/leads/audit", async (req, res) => {
  try {
    const data = SubmitAuditBody.parse(req.body);
    await sendAuditEmail(data);
    const body = SubmitAuditResponse.parse({ ok: true });
    res.json(body);
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: err.issues[0]?.message ?? "Invalid request" });
      return;
    }
    req.log.error({ err }, "Failed to handle audit submission");
    res.status(500).json({ error: "Could not send your request. Please try again." });
  }
});

export default router;
