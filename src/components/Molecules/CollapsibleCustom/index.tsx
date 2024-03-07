import { Button } from '@/components/Atoms/ui/button';
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@/components/Atoms/ui/collapsible';
import { ChevronsUpDown } from 'lucide-react';
import { useState } from 'react';

const CollapsibleCustom = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className="w-[350px] space-y-2 h-56"
      >
        <div className="flex items-center justify-between space-x-4 px-4">
          <h4 className="text-sm font-semibold">Collapsible</h4>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="w-9 p-0">
              <ChevronsUpDown className="h-4 w-4" />
              <span className="sr-only">Toggle</span>
            </Button>
          </CollapsibleTrigger>
        </div>
        <div className="rounded-md border px-4 py-3 font-mono text-sm">
          An interactive component which expands/collapses a panel.
        </div>
        <CollapsibleContent className="space-y-2 ">
          <div className="rounded-md border px-4 py-3 font-mono text-sm text-ellipsis overflow-hidden whitespace-nowrap">
            https://www.radix-ui.com/primitives/docs/components/collapsible
          </div>
          <div className="rounded-md border px-4 py-3 font-mono text-sm text-ellipsis overflow-hidden whitespace-nowrap">
            https://www.radix-ui.com/primitives/docs/components/collapsible#api-reference
          </div>
        </CollapsibleContent>
      </Collapsible>
    </>
  );
};
export default CollapsibleCustom;
