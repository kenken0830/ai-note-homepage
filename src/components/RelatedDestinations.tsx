import { EditorialLink } from "@/components/EditorialLink";
import { editorialDestinations, type EditorialDestination } from "@/data/editorialNavigation";

export function RelatedDestinations({
  destinations,
  placement,
}: {
  destinations: readonly EditorialDestination[];
  placement: string;
}) {
  return (
    <nav className="editorial-related" aria-label="関連ページ">
      <ul className="editorial-shell">
        {destinations.map((purpose) => (
          <li key={purpose}>
            <EditorialLink
              className="editorial-inline-link"
              href={editorialDestinations[purpose].href}
              purpose={purpose}
              placement={placement}
            >
              {editorialDestinations[purpose].ja}
              <span aria-hidden="true">→</span>
            </EditorialLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
