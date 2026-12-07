import type { Metadata } from "next"
import Link from "next/link"
import { PolicyPage, PolicySection } from "@/components/luxivie-landing/PolicyPage"

export const metadata: Metadata = {
  title: "Shipping & Delivery | Luxivie",
  description: "Shipping, delivery, tracking, and order support information for Luxivie products purchased through Amazon.ca.",
}

export default function ShippingPage() {
  return (
    <PolicyPage
      eyebrow="Customer care"
      title="Shipping & Delivery"
      updated="December 6, 2026"
      intro={<>Luxivie products are currently available to purchase through Amazon.ca. When you select “Buy on Amazon.ca” on our website, you will leave Luxivie.ca to complete your order on Amazon.</>}
    >
      <PolicySection title="Where we deliver">
        <p>Luxivie focuses on customers in Canada. Enter your delivery address on Amazon.ca to check whether your chosen product is available for delivery to your location.</p>
        <p>Availability can vary by product, seller and delivery address. Please check the offer&apos;s “Sold by” and “Ships from” information before ordering.</p>
      </PolicySection>

      <PolicySection title="Shipping costs and delivery estimates">
        <p>The shipping options, charges and estimated delivery date for your order are shown on Amazon.ca. Review these details at checkout before placing your order.</p>
        <p>Prime benefits and free-shipping offers apply only where Amazon shows that your order is eligible. Luxivie.ca does not promise a fixed delivery time or a separate free-shipping offer for Amazon purchases.</p>
      </PolicySection>

      <PolicySection title="Track your order">
        <p>To check your delivery status:</p>
        <ol>
          <li>Sign in to the Amazon.ca account used to place your order.</li>
          <li>Open <strong>Your Orders</strong>.</li>
          <li>Select your Luxivie order and view the tracking or delivery information available.</li>
        </ol>
        <p>The latest order-specific information will be available through Amazon.</p>
      </PolicySection>

      <PolicySection title="Delayed or missing deliveries">
        <p>If your order is delayed, missing or marked as delivered but you have not received it, open the order in Amazon.ca and use the available help options. Amazon or the seller responsible for the order can review its delivery details.</p>
        <p>For a damaged, leaking or incorrect product, please also see our <Link href="/returns"><strong>Returns &amp; Refunds</strong></Link> page.</p>
      </PolicySection>

      <PolicySection title="Changes and cancellations">
        <p>If you need to change or cancel an order, check the options available in <strong>Your Orders</strong> on Amazon.ca. Available actions depend on the order&apos;s status. Please do not assume a change is confirmed until Amazon confirms it.</p>
      </PolicySection>

      <PolicySection title="Product questions">
        <p>For questions about choosing or using Luxivie products, contact <a href="mailto:support@luxivie.ca"><strong>support@luxivie.ca</strong></a>.</p>
        <p>For delivery and order-status questions, start with your Amazon.ca order so the relevant order information is available. Please never send us your Amazon password or payment-card details.</p>
      </PolicySection>
    </PolicyPage>
  )
}
