import { useFormStatus } from 'react-dom';
import { Button } from '../ui/button';
import { Loader2 } from 'lucide-react';

const SubmitBtn = () => {
  const { pending } = useFormStatus();

  if (pending)
    return (
      <Button
        disabled
        className="w-[300px] h-[50px] text-xl text-black bg-white border-black border my-4"
      >
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Submitting ...
      </Button>
    );
  return (
    <Button
      type="submit"
      variant="outline"
      className="w-[300px] h-[50px] text-xl hover:bg-[#9883f5] hover:text-gray-100 hover:cursor-pointer my-4 transition ease-in"
    >
      Submit
    </Button>
  );
};

export default SubmitBtn;
