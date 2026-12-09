import { CoverLayout } from "@/components/portfolio/layout/CoverLayout";
import type { PortfolioPageProps } from "@/types/portfolio";

interface PortfolioCoverProps extends PortfolioPageProps {
  title: string;
  contacts?: readonly string[];
  profile: { name: string; role: string; focus: string; year: string };
}

export function PortfolioCover({ profile, contacts, ...page }: PortfolioCoverProps) {
  return (
    <CoverLayout {...page} kind="main" lead={<p className="cover-year">{profile.year}</p>}>
      <div className="cover-details">
        <p className="cover-name">{profile.name}</p>
        <div className="cover-role">
          <p>{profile.role}</p>
          <p className="metadata">{profile.focus}</p>
          {contacts?.map((contact) => <p key={contact} className="metadata">{contact}</p>)}
        </div>
      </div>
    </CoverLayout>
  );
}
