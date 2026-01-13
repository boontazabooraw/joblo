"use client";

interface IForm {
  isTriggered: boolean;
}

const CreateForm = ({ isTriggered }: IForm) => {
  return (
    <main
      className={`${!isTriggered && "hidden"} absolute inset-0 flex min-h-screen items-center justify-center bg-black/50`}
    >
      <div></div>
    </main>
  );
};

export default CreateForm;
