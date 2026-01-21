"use client";

import { FolderPlusIcon, XSquareIcon } from "@phosphor-icons/react";
import { useCallback, useState } from "react";
import CreateForm from "./CreateForm";

const Toolbar = () => {
  const [formTriggered, setFormTriggered] = useState(false);

  const handleCreateForm = useCallback(() => {
    setFormTriggered(!formTriggered);
  }, [formTriggered]);

  const handleDataFromForm = (triggered: boolean) => {
    setFormTriggered(triggered);
  }

  return (
    <>
      <div className="absolute z-30">
        <CreateForm isTriggered={formTriggered} handleCreateForm={handleDataFromForm}>
          <div className="bg-foreground text-background absolute top-0 left-0 flex w-full items-center justify-between p-2">
            <h1 className="px-2 tracking-widest">Create job application</h1>
            <button
              onClick={() => setFormTriggered(!formTriggered)}
              className="text-red-600 transition-colors duration-200 hover:text-red-700"
            >
              <XSquareIcon size={32} weight="fill" className="" />
            </button>
          </div>
        </CreateForm>
      </div>
      <div className="bg-foreground text-background fixed bottom-0 z-20 flex h-18 w-screen items-center justify-center p-6 lg:top-0 lg:h-full lg:max-w-18 lg:flex-col lg:items-center lg:justify-normal">
        <button onClick={() => setFormTriggered(!formTriggered)}>
          <FolderPlusIcon size={32} weight="fill" />
        </button>
      </div>
    </>
  );
};

export default Toolbar;
