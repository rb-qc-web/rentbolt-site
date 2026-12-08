import ListingEditorClient from "./ListingEditorClient";

export const metadata = {
  title: "Edit listing — RentBolt Admin",
  robots: { index: false, follow: false },
};

export default function ListingEditorPage({ params }) {
  return <ListingEditorClient id={params.id} />;
}
