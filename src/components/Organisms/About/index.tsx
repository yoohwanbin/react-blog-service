'use client';

import { Slider } from '@/components/Atoms/ui/slider';
import {
  ContextMenuCustom,
  CommandDialogCustom,
  AlertDialogCustom,
  ShareDialog,
  DrawerDialog,
  DropdownMenuCustom,
  AccordionCustom,
  CarouselCustom,
  CollapsibleCustom,
  PaginationCustom,
} from '@/components/Molecules';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/Atoms/ui/card';
import CalendarCustom from '@/components/Molecules/CalendarCustom';

const About = () => {
  return (
    <div className="w-full h-full grid grid-cols-2 pt-24 items-center justify-items-center pb-14 gap-20">
      <div className="flex items-center h-40">
        <h1 className="text-6xl">About</h1>
      </div>
      <div id="emptyBox" />

      <div
        id="popup-components"
        className="grid grid-cols-2 items-center justify-items-center gap-4"
      >
        <ContextMenuCustom />
        <CommandDialogCustom />
        <AlertDialogCustom />
        <ShareDialog />
        <DrawerDialog />
        <DropdownMenuCustom />
      </div>

      <AccordionCustom />
      <CarouselCustom />
      <Slider defaultValue={[50]} max={100} step={1} className="w-80" />
      <CalendarCustom />
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>
      <CollapsibleCustom />
      <PaginationCustom />
    </div>
  );
};

export default About;
