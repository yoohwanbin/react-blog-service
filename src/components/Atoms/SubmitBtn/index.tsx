import { useFormStatus } from 'react-dom';
import { Button } from '../ui/button';
import { Loader2 } from 'lucide-react';

const SubmitBtn = () => {
  const { pending } = useFormStatus();

  if (pending)
    return (
      <Button
        disabled
        className="w-[1000px] h-[50px] text-xl text-black bg-white border-black border"
      >
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Submitting ...
      </Button>
    );
  return (
    <Button
      type="submit"
      variant="outline"
      className="w-[1000px] h-[50px] text-xl hover:bg-[#8168f1] hover:text-gray-100 hover:cursor-pointer"
    >
      Submit
    </Button>
  );
};

export default SubmitBtn;
