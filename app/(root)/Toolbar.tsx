"use client";

import { FolderPlusIcon } from "@phosphor-icons/react";

const Toolbar = () => {
  return (
    <div className="bg-foreground text-background fixed bottom-0 z-10 flex h-18 w-screen items-center justify-center p-6 lg:top-0 lg:h-full lg:max-w-18 lg:flex-col lg:items-center lg:justify-normal">
      <button>
        <FolderPlusIcon size={32} weight="fill" />
      </button>
    </div>
  );
};

export default Toolbar;
