import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

interface DialogFormProps {
  open: boolean;
  onOpenDelete: (open: boolean) => void;
  name: string;
  email: string;
  id: number;
}

interface User {
  id: number;
  name: string;
  email: string;
}

export function AlertDialogDelete({
  email,
  id,
  name,
  onOpenDelete,
  open,
}: DialogFormProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenDelete}>
      {/* <AlertDialogTrigger asChild>
        <Button variant="outline">Show Dialog</Button>
      </AlertDialogTrigger> */}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            {name} User, id: {id},email: {email} from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              onDelete({ email, id, name });
              onOpenDelete(false);
            }}
          >
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

async function onDelete(params: User) {
  console.log(params.id);
  await fetch(`/api/user/${params.id}`, {
    method: 'DELETE',
  });
}
