import JsonLd from "@/components/JsonLd";
import {
  graph,
  localBusinessSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";

export default function LocalBusinessSchema() {
  return (
    <JsonLd
      data={graph(organizationSchema(), localBusinessSchema(), websiteSchema())}
    />
  );
}
