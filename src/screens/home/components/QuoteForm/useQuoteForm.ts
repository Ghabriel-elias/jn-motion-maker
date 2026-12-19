import { Form } from "antd";
import dayjs, { type Dayjs } from "dayjs";

import type { QuoteValues } from "@/types";
import { buildQuoteMessage, openInNewTab, waLink } from "@/utils/whatsapp";

export function useQuoteForm() {
  const [form] = Form.useForm<QuoteValues>();

  const submit = (values: QuoteValues) => {
    openInNewTab(waLink(buildQuoteMessage(values)));
  };

  const isPastDate = (date: Dayjs) => date.isBefore(dayjs(), "day");

  return { form, submit, isPastDate };
}
