import RequestWorkspace from "@/components/request/RequestWorkspace/RequestWorkspace";
import { getRequest } from "@/lib/getRequest";
import { getStatuses } from "@/lib/getStatuses";

export default async function HomePage() {
  const request = await getRequest();
  const statuses = await getStatuses();

  return <RequestWorkspace request={request} statuses={statuses} />;
}
