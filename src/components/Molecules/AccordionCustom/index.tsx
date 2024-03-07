import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/Atoms/ui/accordion';

const AccordionCustom = () => {
  return (
    <>
      <Accordion type="single" collapsible className="w-[500px] h-56">
        <AccordionItem value="item-1">
          <AccordionTrigger>Accordion</AccordionTrigger>
          <AccordionContent>
            A vertically stacked set of interactive headings that each reveal a
            section of content.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Desc</AccordionTrigger>
          <AccordionContent>
            https://www.radix-ui.com/primitives/docs/components/accordion
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>API Reference</AccordionTrigger>
          <AccordionContent>
            https://www.radix-ui.com/primitives/docs/components/accordion#api-reference
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </>
  );
};
export default AccordionCustom;
