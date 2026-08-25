import { Map, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { districts, type DistrictId } from '@/data/portfolio';

type DistrictMapProps = {
  activeId: DistrictId;
  onSelect: (id: DistrictId) => void;
};

function DistrictButtons({ activeId, onSelect, closeOnSelect = false }: DistrictMapProps & { closeOnSelect?: boolean }) {
  return (
    <ol className="district-map-list">
      {districts.map((district) => {
        const button = (
          <button
            type="button"
            className={district.id === activeId ? 'is-active' : undefined}
            aria-current={district.id === activeId ? 'step' : undefined}
            onClick={() => onSelect(district.id)}
          >
            <span>{district.number}</span>
            <strong>{district.shortTitle}</strong>
            <small>{district.eyebrow}</small>
          </button>
        );

        return (
          <li key={district.id}>
            {closeOnSelect ? <SheetClose asChild>{button}</SheetClose> : button}
          </li>
        );
      })}
    </ol>
  );
}

export function DistrictMap({ activeId, onSelect }: DistrictMapProps) {
  return (
    <>
      <nav className="district-map desktop-district-map" aria-label="Signal City districts">
        <div className="district-map-heading"><Map aria-hidden="true" /> City map</div>
        <DistrictButtons activeId={activeId} onSelect={onSelect} />
      </nav>

      <Sheet>
        <SheetTrigger asChild>
          <Button className="mobile-map-trigger" variant="outline" size="icon" aria-label="Open city map">
            <Menu aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Signal City map</SheetTitle>
            <SheetDescription>Jump directly to any part of Minn&apos;s product journey.</SheetDescription>
          </SheetHeader>
          <nav className="mobile-district-map" aria-label="Signal City districts">
            <DistrictButtons activeId={activeId} onSelect={onSelect} closeOnSelect />
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
