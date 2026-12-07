import type { Metadata } from "next"
import { PolicyPage, PolicySection } from "@/components/luxivie-landing/PolicyPage"

export const metadata: Metadata = {
  title: "Returns & Refunds | Luxivie",
  description: "How to request a return, replacement, or refund for Luxivie products purchased through Amazon.ca.",
}

export default function ReturnsPage() {
  return (
    <PolicyPage
      eyebrow="Customer care"
      title="Returns & Refunds"
      updated="December 6, 2026"
      intro={<>For purchases made on Amazon.ca, start your return, replacement or refund request through your Amazon order. This helps connect your request to the correct product, seller and purchase details.</>}
    >
      <PolicySection title="Check the options for your order">
        <p>Return eligibility, deadlines, item-condition requirements and any return-shipping charges depend on the terms applicable to your purchase. Check the product listing before buying and the options shown in <strong>Your Orders</strong> afterwards.</p>
        <p>This page explains how to get help. It does not create an additional Luxivie return window or money-back guarantee for Amazon purchases.</p>
      </PolicySection>

      <PolicySection title="How to request a return or replacement">
        <ol>
          <li>Sign in to the Amazon.ca account used for your purchase.</li>
          <li>Open <strong>Your Orders</strong> and select your Luxivie order.</li>
          <li>Choose <strong>Return or Replace Items</strong>, if that option is available, or use the order&apos;s customer-service options.</li>
          <li>Follow the instructions provided for that specific item, including any packaging, label, drop-off or shipping requirements.</li>
        </ol>
        <p>Please do not send products to Luxivie or to an address found elsewhere online without return instructions for your order.</p>
      </PolicySection>

      <PolicySection title="Opened or used products">
        <p>Do not assume that an opened or used personal-care product qualifies for a standard return. Check the terms and support options for the specific item in your Amazon.ca order.</p>
        <p>If no return option appears, use Amazon&apos;s customer-service options to ask about your situation. A product issue may need to be reviewed separately from a change-of-mind return.</p>
      </PolicySection>

      <PolicySection title="Damaged, leaking or incorrect items">
        <p>If your product arrives damaged, leaking or different from what you ordered, report the issue through your Amazon.ca order as soon as reasonably possible.</p>
        <p>Keep the packaging and, where practical, photographs of the issue until you receive instructions. Do not mail back a leaking product without following the return and packaging instructions provided.</p>
        <p>You can also contact <a href="mailto:support@luxivie.ca"><strong>support@luxivie.ca</strong></a> to tell us about a product-quality concern. Please include the product name and batch or lot code if available. We may ask for information needed to review the issue, but please do not send payment-card details or account passwords.</p>
      </PolicySection>

      <PolicySection title="Refunds and exchanges">
        <p>For an approved refund, check the amount, method and status shown through Amazon.ca. Processing time can depend on the return process and your payment provider; this page does not promise a separate refund deadline.</p>
        <p>If you would prefer a different Luxivie product, check whether Amazon offers a replacement or whether a separate order is needed. Selecting the correct hair-care routine before buying can help: Rosemary Mint is intended for oily hair and is not recommended for dry hair; Biotin + Keratin is intended for normal-to-dry hair.</p>
      </PolicySection>

      <PolicySection title="Need help?">
        <p>For an order-specific return or refund, begin with <strong>Your Orders</strong> on Amazon.ca. For product questions or quality concerns, contact <a href="mailto:support@luxivie.ca"><strong>support@luxivie.ca</strong></a>.</p>
        <p>Nothing on this page limits any rights or remedies you may have under applicable consumer-protection law.</p>
      </PolicySection>
    </PolicyPage>
  )
}
