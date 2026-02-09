import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldGroup } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

interface DialogFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  name: string;
  email: string;
  id: number;
}

interface User {
  id: number;
  name: string;
  email: string;
}

export function DialogForm({
  email,
  name,
  onOpenChange,
  open,
  id,
}: DialogFormProps) {
  const [editForm, seteditForm] = useState<User>({
    name,
    email,
    id,
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (isOpen) {
          seteditForm({ name, email, id });
        }
        onOpenChange(isOpen);
      }}
    >
      <form>
        {/* <DialogTrigger asChild>
          <Button variant="outline">Edit</Button>
        </DialogTrigger> */}
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">ID</Label>
              <p>{editForm.id}</p>
            </Field>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input
                id="name-1"
                name="name"
                value={editForm.name}
                onChange={(e) =>
                  seteditForm((pre) => ({ ...pre, name: e.target.value }))
                }
              />
            </Field>
            <Field>
              <Label htmlFor="username-1">Email</Label>
              <Input
                id="username-1"
                name="username"
                value={editForm.email}
                onChange={(e) =>
                  seteditForm((pre) => ({ ...pre, email: e.target.value }))
                }
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              type="submit"
              onClick={() => {
                onClickUpdate({
                  name: editForm.name,
                  email: editForm.email,
                  id: editForm.id,
                });
                onOpenChange(false);
              }}
            >
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}

async function onClickUpdate(params: User) {
  await fetch(`/api/user/${params.id}`, {
    method: 'POST',
    body: JSON.stringify({
      name: params.name,
      id: params.id,
      email: params.email,
    }),
  });
}
