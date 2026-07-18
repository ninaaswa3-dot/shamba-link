import { useState } from "react";
import { MessageCircle, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/providers/trpc";

interface InquiryDialogProps {
  listingId: number;
  listingTitle: string;
  unit: string;
  trigger: React.ReactNode;
}

export function InquiryDialog({ listingId, listingTitle, unit, trigger }: InquiryDialogProps) {
  const [open, setOpen] = useState(false);
  const [buyerName, setBuyerName] = useState("");
  const [contact, setContact] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [message, setMessage] = useState("");

  const utils = trpc.useUtils();
  const send = trpc.inquiries.create.useMutation({
    onSuccess: () => {
      toast.success("Inquiry sent!", {
        description: "The seller has your message and will reach out to you directly.",
      });
      void utils.inquiries.list.invalidate();
      void utils.stats.overview.invalidate();
      setOpen(false);
      setBuyerName("");
      setContact("");
      setQuantity("1");
      setMessage("");
    },
    onError: (err) => toast.error("Could not send inquiry", { description: err.message }),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Number(quantity);
    if (!buyerName.trim() || !contact.trim() || !message.trim()) {
      toast.error("Please fill in your name, contact and message");
      return;
    }
    send.mutate({
      listingId,
      buyerName: buyerName.trim(),
      contact: contact.trim(),
      message: message.trim(),
      quantity: Number.isFinite(qty) && qty >= 1 ? Math.floor(qty) : 1,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display text-xl">
            <MessageCircle className="h-5 w-5 text-primary" />
            Message the seller
          </DialogTitle>
          <DialogDescription className="line-clamp-1">
            About: {listingTitle}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="mt-2 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="inq-name">Your name</Label>
              <Input
                id="inq-name"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Jane Muthoni"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="inq-qty">Quantity ({unit}s)</Label>
              <Input
                id="inq-qty"
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="inq-contact">Phone or email</Label>
            <Input
              id="inq-contact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+254 7xx xxx xxx"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="inq-msg">Message</Label>
            <Textarea
              id="inq-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi, is this still available? I'd like to discuss price, viewing and delivery…"
            />
          </div>
          <Button type="submit" disabled={send.isPending} className="h-11 rounded-xl font-semibold">
            {send.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Send className="mr-2 h-4 w-4" />
            )}
            Send inquiry
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
