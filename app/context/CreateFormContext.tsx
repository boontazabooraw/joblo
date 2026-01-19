import { createContext, useState } from "react";

interface FormContextType {
  isTriggered: boolean;
  changeTrigger: () => void;
}

const CreateFormContext = createContext<FormContextType | undefined>(undefined);

const FormProvider = ({ children }: React.PropsWithChildren) => {
  const [isTriggered, setIsTriggered] = useState<boolean>(false);
  const changeTrigger = () => setIsTriggered((prev) => !prev);

  return (
    <CreateFormContext.Provider value={{ isTriggered, changeTrigger }}>
      {children}
    </CreateFormContext.Provider>
  );
};

export { FormProvider, CreateFormContext };
