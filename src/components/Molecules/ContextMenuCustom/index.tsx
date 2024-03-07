import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
} from '@/components/Atoms/ui/context-menu';

const ContextMenuCustom = () => {
  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger className="flex h-[75px] w-[150px] items-center justify-center rounded-md border border-dashed text-sm">
          Right click 👆
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Home</ContextMenuItem>
          <ContextMenuItem>Create</ContextMenuItem>
          <ContextMenuItem>About</ContextMenuItem>
          <ContextMenuItem>Just</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </>
  );
};

export default ContextMenuCustom;
