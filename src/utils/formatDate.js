import { format } from "date-fns";

export const formatDate = (dateValue, pattern = "dd/MM/yyyy HH:mm") =>
  dateValue ? format(new Date(dateValue), pattern) : "-";
