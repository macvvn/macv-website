"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface QuoteFormProps {
  productName?: string
}

export default function QuoteForm({ productName }: QuoteFormProps) {
  const [submitted, setSubmitted] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [formData, setFormData] = React.useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    country: "",
    productOfInterest: productName ?? "",
    quantityRequired: "",
    message: "",
  })

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleCountryChange(value: string) {
    setFormData((prev) => ({ ...prev, country: value }))
  }

  async function handleSubmit(e: React.BaseSyntheticEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (!res.ok) throw new Error("Failed to send")
      setSubmitted(true)
    } catch {
      setError("Something went wrong. Please try again or email us directly.")
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 border border-border bg-muted/40 p-8">
        <div className="h-1 w-12 bg-primary" />
        <h3 className="font-heading text-3xl font-light text-foreground">
          Thank You
        </h3>
        <p className="text-base text-muted-foreground">
          Your quote request has been received. A member of our team will be in
          touch within 24 hours.
        </p>
        {productName && (
          <p className="text-sm text-muted-foreground">
            Product of interest:{" "}
            <span className="font-medium text-foreground">{productName}</span>
          </p>
        )}
        <p className="text-sm text-muted-foreground">
          You may send artwork or logos to{" "}
          <a
            href="mailto:sales.macv@gmail.com"
            className="text-primary underline underline-offset-4"
          >
            sales.macv@gmail.com
          </a>{" "}
          at any time.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-2 rounded-none"
          onClick={() => setSubmitted(false)}
        >
          Submit Another Request
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {productName && (
        <div className="border-l-2 border-primary bg-muted/40 px-4 py-3">
          <p className="text-sm text-muted-foreground">
            Requesting a quote for{" "}
            <span className="font-medium text-foreground">{productName}</span>
          </p>
        </div>
      )}

      {/* Row 1: Full Name + Company Name */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="fullName" className="text-sm font-medium">
            Full Name <span className="text-primary">*</span>
          </Label>
          <Input
            id="fullName"
            name="fullName"
            placeholder="Jane Smith"
            required
            value={formData.fullName}
            onChange={handleChange}
            className="rounded-none"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="companyName" className="text-sm font-medium">
            Company Name <span className="text-primary">*</span>
          </Label>
          <Input
            id="companyName"
            name="companyName"
            placeholder="Acme Brands Inc."
            required
            value={formData.companyName}
            onChange={handleChange}
            className="rounded-none"
          />
        </div>
      </div>

      {/* Row 2: Email + Phone */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email" className="text-sm font-medium">
            Email <span className="text-primary">*</span>
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="jane@example.com"
            required
            value={formData.email}
            onChange={handleChange}
            className="rounded-none"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone" className="text-sm font-medium">
            Phone{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+1 212 555 0100"
            value={formData.phone}
            onChange={handleChange}
            className="rounded-none"
          />
        </div>
      </div>

      {/* Row 3: Country */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="country" className="text-sm font-medium">
          Country <span className="text-primary">*</span>
        </Label>
        <Select
          required
          value={formData.country}
          onValueChange={handleCountryChange}
        >
          <SelectTrigger id="country" className="w-full rounded-none">
            <SelectValue placeholder="Select your country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="gb">United Kingdom</SelectItem>
            <SelectItem value="de">Germany</SelectItem>
            <SelectItem value="fr">France</SelectItem>
            <SelectItem value="nl">Netherlands</SelectItem>
            <SelectItem value="it">Italy</SelectItem>
            <SelectItem value="es">Spain</SelectItem>
            <SelectItem value="other-eu">Other EU</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Row 4: Product of Interest + Quantity */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="productOfInterest" className="text-sm font-medium">
            Product of Interest
          </Label>
          <Select
            value={formData.productOfInterest}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, productOfInterest: value }))}
          >
            <SelectTrigger id="productOfInterest" className="w-full rounded-none">
              <SelectValue placeholder="Select a product" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="T-Shirt">T-Shirt</SelectItem>
              <SelectItem value="Polo">Polo</SelectItem>
              <SelectItem value="Hoodie">Hoodie</SelectItem>
              <SelectItem value="Outerwear">Outerwear</SelectItem>
              <SelectItem value="Dressing Gown">Dressing Gown</SelectItem>
              <SelectItem value="Knitting Sweater">Knitting Sweater</SelectItem>
              <SelectItem value="School Backpack">School Backpack</SelectItem>
              <SelectItem value="Member Backpack">Member Backpack</SelectItem>
              <SelectItem value="Foldable Backpack">Foldable Backpack</SelectItem>
              <SelectItem value="Tote Bag">Tote Bag</SelectItem>
              <SelectItem value="Sports Bag">Sports Bag</SelectItem>
              <SelectItem value="Toiletry Bag">Toiletry Bag</SelectItem>
              <SelectItem value="Cross Body Bag">Cross Body Bag</SelectItem>
              <SelectItem value="Shoulder Bag">Shoulder Bag</SelectItem>
              <SelectItem value="Cooler Bag">Cooler Bag</SelectItem>
              <SelectItem value="Wine Bag">Wine Bag</SelectItem>
              <SelectItem value="Cap">Cap</SelectItem>
              <SelectItem value="Bucket Hat">Bucket Hat</SelectItem>
              <SelectItem value="Beanie with Pompom">Beanie with Pompom</SelectItem>
              <SelectItem value="Skull Beanie">Skull Beanie</SelectItem>
              <SelectItem value="Winter Scarf">Winter Scarf</SelectItem>
              <SelectItem value="Summer Scarf">Summer Scarf</SelectItem>
              <SelectItem value="Sports Towel">Sports Towel</SelectItem>
              <SelectItem value="Cotton Towel">Cotton Towel</SelectItem>
              <SelectItem value="Rain Coat">Rain Coat</SelectItem>
              <SelectItem value="Umbrella">Umbrella</SelectItem>
              <SelectItem value="Plush Toy">Plush Toy</SelectItem>
              <SelectItem value="Pillow Case">Pillow Case</SelectItem>
              <SelectItem value="Socks">Socks</SelectItem>
              <SelectItem value="Woven Patch">Woven Patch</SelectItem>
              <SelectItem value="Embroidery Patch">Embroidery Patch</SelectItem>
              <SelectItem value="Dog Walking Street Bag">Dog Walking Street Bag</SelectItem>
              <SelectItem value="Pet Bandana">Pet Bandana</SelectItem>
              <SelectItem value="Sublimation Products">Sublimation Products</SelectItem>
              <SelectItem value="Basic Wooden Décor Product">Basic Wooden Décor Product</SelectItem>
              <SelectItem value="Bamboo Wooden Product">Bamboo Wooden Product</SelectItem>
              <SelectItem value="Packaging">Packaging</SelectItem>
              <SelectItem value="Hangtag">Hangtag</SelectItem>
              <SelectItem value="Price Tag">Price Tag</SelectItem>
              <SelectItem value="Flyer">Flyer</SelectItem>
              <SelectItem value="Pen">Pen</SelectItem>
              <SelectItem value="Others">Others</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="quantityRequired" className="text-sm font-medium">
            Quantity Required
          </Label>
          <Input
            id="quantityRequired"
            name="quantityRequired"
            type="number"
            min={1}
            placeholder="500"
            value={formData.quantityRequired}
            onChange={handleChange}
            className="rounded-none"
          />
        </div>
      </div>

      {/* Row 5: Message */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="message" className="text-sm font-medium">
          Custom Requirements / Message <span className="text-primary">*</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          placeholder="Describe your project, branding requirements, timeline, or any specific customisation needs..."
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className="rounded-none resize-y"
        />
      </div>

      {/* Attachment hint */}
      <p className="text-xs text-muted-foreground">
        You may send artwork / logos to{" "}
        <a
          href="mailto:sales.macv@gmail.com"
          className="text-primary underline underline-offset-4"
        >
          sales.macv@gmail.com
        </a>{" "}
        after submission.
      </p>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      <Button
        type="submit"
        disabled={loading}
        size="lg"
        className="w-full rounded-none bg-primary text-primary-foreground hover:bg-primary/85 sm:w-auto"
      >
        {loading ? "Sending…" : "Submit Quote Request"}
      </Button>
    </form>
  )
}
