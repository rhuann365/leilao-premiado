import { AboutSale } from "@/components/AboutSale";
import { BidDemoProvider } from "@/components/bid-demo/BidDemoProvider";
import { BidDialog } from "@/components/bid-demo/BidDialog";
import { ActivitySection } from "@/components/ActivitySection";
import { CampaignInformation } from "@/components/CampaignInformation";
import { DeliveryInformation } from "@/components/DeliveryInformation";
import { DemoNotice } from "@/components/DemoNotice";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductDetails } from "@/components/ProductDetails";
import { VisitorIdentification } from "@/components/VisitorIdentification";
import { WhatsAppCard } from "@/components/WhatsAppCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getSiteContent } from "@/lib/site-content";

export default async function Home() {
  const content = await getSiteContent();
  const { site, product, campaign } = content;

  const maxBids = Math.ceil(campaign.goalCents / campaign.demonstrationIncrementCents);

  return (
    <BidDemoProvider maxBids={maxBids}>
      <Header brandName={site.brandName} whatsappUrl={site.whatsappUrl} />
      <DemoNotice />
      <main className="flex-1">
        <Hero content={content} />

        <Container className="space-y-8 pb-16 sm:space-y-12">
          <Reveal>
            <CampaignInformation
              goalCents={campaign.goalCents}
              referenceParticipationCents={campaign.referenceParticipationCents}
              incrementCents={campaign.demonstrationIncrementCents}
            />
          </Reveal>
          <Reveal>
            <AboutSale />
          </Reveal>
          <Reveal>
            <ProductDetails product={product} />
          </Reveal>
          <Reveal>
            <ActivitySection />
          </Reveal>
          <Reveal>
            <WhatsAppCard url={site.whatsappUrl} />
          </Reveal>
          <Reveal>
            <VisitorIdentification />
          </Reveal>
          <Reveal>
            <DeliveryInformation text={site.deliveryInformation} />
          </Reveal>
          <Reveal>
            <FAQ />
          </Reveal>
        </Container>
      </main>
      <Footer brandName={site.brandName} contactInformation={site.contactInformation} />
      <BidDialog
        goalCents={campaign.goalCents}
        referenceCents={campaign.referenceParticipationCents}
        incrementCents={campaign.demonstrationIncrementCents}
      />
    </BidDemoProvider>
  );
}
