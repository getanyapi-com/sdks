// Generated - do not edit. Regenerate with: pnpm generate

import { AnyAPI as AnyAPIBase } from "../core/index.js";

import type { RequestOptions, RunResult } from "../core/index.js";

import type { SkuMap } from "./sku-map.js";

import { AhrefsNamespace } from "./platforms/ahrefs.js";
import { AirbnbNamespace } from "./platforms/airbnb.js";
import { AlibabaNamespace } from "./platforms/alibaba.js";
import { Alibaba1688Namespace } from "./platforms/alibaba_1688.js";
import { AliexpressNamespace } from "./platforms/aliexpress.js";
import { AmazonNamespace } from "./platforms/amazon.js";
import { AppstoreNamespace } from "./platforms/appstore.js";
import { AsosNamespace } from "./platforms/asos.js";
import { BaiduNamespace } from "./platforms/baidu.js";
import { BestbuyNamespace } from "./platforms/bestbuy.js";
import { BilibiliNamespace } from "./platforms/bilibili.js";
import { BingNamespace } from "./platforms/bing.js";
import { BlueskyNamespace } from "./platforms/bluesky.js";
import { BookingNamespace } from "./platforms/booking.js";
import { BraveNamespace } from "./platforms/brave.js";
import { CapterraNamespace } from "./platforms/capterra.js";
import { CardsNamespace } from "./platforms/cards.js";
import { ChatgptNamespace } from "./platforms/chatgpt.js";
import { CoinmarketcapNamespace } from "./platforms/coinmarketcap.js";
import { CompanyEnrichmentNamespace } from "./platforms/company_enrichment.js";
import { CompanyIdentifyNamespace } from "./platforms/company_identify.js";
import { CompanySearchNamespace } from "./platforms/company_search.js";
import { CongressNamespace } from "./platforms/congress.js";
import { ContactEnrichmentNamespace } from "./platforms/contact_enrichment.js";
import { DouyinNamespace } from "./platforms/douyin.js";
import { DuckduckgoNamespace } from "./platforms/duckduckgo.js";
import { EbayNamespace } from "./platforms/ebay.js";
import { EmailNamespace } from "./platforms/email.js";
import { EmailFindingNamespace } from "./platforms/email_finding.js";
import { EmailVerificationNamespace } from "./platforms/email_verification.js";
import { EtsyNamespace } from "./platforms/etsy.js";
import { FacebookNamespace } from "./platforms/facebook.js";
import { FiverrNamespace } from "./platforms/fiverr.js";
import { G2Namespace } from "./platforms/g2.js";
import { GeminiNamespace } from "./platforms/gemini.js";
import { GithubNamespace } from "./platforms/github.js";
import { GlassdoorNamespace } from "./platforms/glassdoor.js";
import { GoogleNamespace } from "./platforms/google.js";
import { GoogleAdsNamespace } from "./platforms/google_ads.js";
import { GoogleFinanceNamespace } from "./platforms/google_finance.js";
import { GoogleFlightsNamespace } from "./platforms/google_flights.js";
import { GoogleHotelsNamespace } from "./platforms/google_hotels.js";
import { GoogleShoppingNamespace } from "./platforms/google_shopping.js";
import { GroundTravelNamespace } from "./platforms/ground_travel.js";
import { HackernewsNamespace } from "./platforms/hackernews.js";
import { IkeaNamespace } from "./platforms/ikea.js";
import { IndeedNamespace } from "./platforms/indeed.js";
import { InstagramNamespace } from "./platforms/instagram.js";
import { JobSearchNamespace } from "./platforms/job_search.js";
import { LevelsNamespace } from "./platforms/levels.js";
import { LinkedinNamespace } from "./platforms/linkedin.js";
import { LinktreeNamespace } from "./platforms/linktree.js";
import { MapsNamespace } from "./platforms/maps.js";
import { MercariNamespace } from "./platforms/mercari.js";
import { MobilePhoneNamespace } from "./platforms/mobile_phone.js";
import { NaverNamespace } from "./platforms/naver.js";
import { NextdoorNamespace } from "./platforms/nextdoor.js";
import { PeopleSearchNamespace } from "./platforms/people_search.js";
import { PerplexityNamespace } from "./platforms/perplexity.js";
import { PersonNamespace } from "./platforms/person.js";
import { PersonEnrichmentNamespace } from "./platforms/person_enrichment.js";
import { PexelsNamespace } from "./platforms/pexels.js";
import { PinterestNamespace } from "./platforms/pinterest.js";
import { PlaystoreNamespace } from "./platforms/playstore.js";
import { PolymarketNamespace } from "./platforms/polymarket.js";
import { PropertyRecordsNamespace } from "./platforms/property_records.js";
import { RealtorNamespace } from "./platforms/realtor.js";
import { RedditNamespace } from "./platforms/reddit.js";
import { RedfinNamespace } from "./platforms/redfin.js";
import { RednoteNamespace } from "./platforms/rednote.js";
import { SamsclubNamespace } from "./platforms/samsclub.js";
import { SecNamespace } from "./platforms/sec.js";
import { SemrushNamespace } from "./platforms/semrush.js";
import { SeoNamespace } from "./platforms/seo.js";
import { SheinNamespace } from "./platforms/shein.js";
import { ShopifyNamespace } from "./platforms/shopify.js";
import { SimilarwebNamespace } from "./platforms/similarweb.js";
import { SlickdealsNamespace } from "./platforms/slickdeals.js";
import { SnapchatNamespace } from "./platforms/snapchat.js";
import { SpotifyNamespace } from "./platforms/spotify.js";
import { SubstackNamespace } from "./platforms/substack.js";
import { TargetNamespace } from "./platforms/target.js";
import { TechnographicsNamespace } from "./platforms/technographics.js";
import { TelegramNamespace } from "./platforms/telegram.js";
import { TemuNamespace } from "./platforms/temu.js";
import { ThreadsNamespace } from "./platforms/threads.js";
import { TiktokNamespace } from "./platforms/tiktok.js";
import { TiktokShopNamespace } from "./platforms/tiktok_shop.js";
import { TripadvisorNamespace } from "./platforms/tripadvisor.js";
import { TrustpilotNamespace } from "./platforms/trustpilot.js";
import { TruthsocialNamespace } from "./platforms/truthsocial.js";
import { TwitchNamespace } from "./platforms/twitch.js";
import { TwitterNamespace } from "./platforms/twitter.js";
import { UnsplashNamespace } from "./platforms/unsplash.js";
import { UpworkNamespace } from "./platforms/upwork.js";
import { VrboNamespace } from "./platforms/vrbo.js";
import { WalmartNamespace } from "./platforms/walmart.js";
import { WebNamespace } from "./platforms/web.js";
import { WechatNamespace } from "./platforms/wechat.js";
import { WeiboNamespace } from "./platforms/weibo.js";
import { WorkdayNamespace } from "./platforms/workday.js";
import { YahooFinanceNamespace } from "./platforms/yahoo_finance.js";
import { YandexNamespace } from "./platforms/yandex.js";
import { YelpNamespace } from "./platforms/yelp.js";
import { YoutubeNamespace } from "./platforms/youtube.js";
import { ZhihuNamespace } from "./platforms/zhihu.js";
import { ZillowNamespace } from "./platforms/zillow.js";

/**
 * The AnyAPI client. Extends the handwritten core base (run/balance/me/catalog/
 * describe) and attaches every platform namespace as a lazily instantiated getter.
 *
 * import { AnyAPI } from "@getanyapi/sdk";
 */
export class AnyAPI extends AnyAPIBase {
  private readonly _namespaces: Record<string, unknown> = {};

  /**
   * Generic typed run for any SKU by slug. A known slug literal infers its input and
   * result type from the SkuMap; any other string returns RunResult<unknown>.
   */
  run<K extends keyof SkuMap>(
    slug: K,
    input: SkuMap[K]["input"],
    options?: RequestOptions,
  ): Promise<SkuMap[K]["result"]>;
  run<T = unknown, S extends string = string>(
    slug: S extends keyof SkuMap ? never : S,
    input: unknown,
    options?: RequestOptions,
  ): Promise<RunResult<T>>;
  run(
    slug: string,
    input: unknown,
    options?: RequestOptions,
  ): Promise<RunResult<unknown>> {
    return super.run(slug, input, options);
  }

  /**
   * Typed methods for the ahrefs platform.
   */
  get ahrefs(): AhrefsNamespace {
    return (this._namespaces["ahrefs"] ??= new AhrefsNamespace(
      this._core,
    )) as AhrefsNamespace;
  }

  /**
   * Typed methods for the airbnb platform.
   */
  get airbnb(): AirbnbNamespace {
    return (this._namespaces["airbnb"] ??= new AirbnbNamespace(
      this._core,
    )) as AirbnbNamespace;
  }

  /**
   * Typed methods for the alibaba platform.
   */
  get alibaba(): AlibabaNamespace {
    return (this._namespaces["alibaba"] ??= new AlibabaNamespace(
      this._core,
    )) as AlibabaNamespace;
  }

  /**
   * Typed methods for the alibaba_1688 platform.
   */
  get alibaba1688(): Alibaba1688Namespace {
    return (this._namespaces["alibaba1688"] ??= new Alibaba1688Namespace(
      this._core,
    )) as Alibaba1688Namespace;
  }

  /**
   * Typed methods for the aliexpress platform.
   */
  get aliexpress(): AliexpressNamespace {
    return (this._namespaces["aliexpress"] ??= new AliexpressNamespace(
      this._core,
    )) as AliexpressNamespace;
  }

  /**
   * Typed methods for the amazon platform.
   */
  get amazon(): AmazonNamespace {
    return (this._namespaces["amazon"] ??= new AmazonNamespace(
      this._core,
    )) as AmazonNamespace;
  }

  /**
   * Typed methods for the appstore platform.
   */
  get appstore(): AppstoreNamespace {
    return (this._namespaces["appstore"] ??= new AppstoreNamespace(
      this._core,
    )) as AppstoreNamespace;
  }

  /**
   * Typed methods for the asos platform.
   */
  get asos(): AsosNamespace {
    return (this._namespaces["asos"] ??= new AsosNamespace(
      this._core,
    )) as AsosNamespace;
  }

  /**
   * Typed methods for the baidu platform.
   */
  get baidu(): BaiduNamespace {
    return (this._namespaces["baidu"] ??= new BaiduNamespace(
      this._core,
    )) as BaiduNamespace;
  }

  /**
   * Typed methods for the bestbuy platform.
   */
  get bestbuy(): BestbuyNamespace {
    return (this._namespaces["bestbuy"] ??= new BestbuyNamespace(
      this._core,
    )) as BestbuyNamespace;
  }

  /**
   * Typed methods for the bilibili platform.
   */
  get bilibili(): BilibiliNamespace {
    return (this._namespaces["bilibili"] ??= new BilibiliNamespace(
      this._core,
    )) as BilibiliNamespace;
  }

  /**
   * Typed methods for the bing platform.
   */
  get bing(): BingNamespace {
    return (this._namespaces["bing"] ??= new BingNamespace(
      this._core,
    )) as BingNamespace;
  }

  /**
   * Typed methods for the bluesky platform.
   */
  get bluesky(): BlueskyNamespace {
    return (this._namespaces["bluesky"] ??= new BlueskyNamespace(
      this._core,
    )) as BlueskyNamespace;
  }

  /**
   * Typed methods for the booking platform.
   */
  get booking(): BookingNamespace {
    return (this._namespaces["booking"] ??= new BookingNamespace(
      this._core,
    )) as BookingNamespace;
  }

  /**
   * Typed methods for the brave platform.
   */
  get brave(): BraveNamespace {
    return (this._namespaces["brave"] ??= new BraveNamespace(
      this._core,
    )) as BraveNamespace;
  }

  /**
   * Typed methods for the capterra platform.
   */
  get capterra(): CapterraNamespace {
    return (this._namespaces["capterra"] ??= new CapterraNamespace(
      this._core,
    )) as CapterraNamespace;
  }

  /**
   * Typed methods for the cards platform.
   */
  get cards(): CardsNamespace {
    return (this._namespaces["cards"] ??= new CardsNamespace(
      this._core,
    )) as CardsNamespace;
  }

  /**
   * Typed methods for the chatgpt platform.
   */
  get chatgpt(): ChatgptNamespace {
    return (this._namespaces["chatgpt"] ??= new ChatgptNamespace(
      this._core,
    )) as ChatgptNamespace;
  }

  /**
   * Typed methods for the coinmarketcap platform.
   */
  get coinmarketcap(): CoinmarketcapNamespace {
    return (this._namespaces["coinmarketcap"] ??= new CoinmarketcapNamespace(
      this._core,
    )) as CoinmarketcapNamespace;
  }

  /**
   * Typed methods for the company_enrichment platform.
   */
  get companyEnrichment(): CompanyEnrichmentNamespace {
    return (this._namespaces["companyEnrichment"] ??=
      new CompanyEnrichmentNamespace(this._core)) as CompanyEnrichmentNamespace;
  }

  /**
   * Typed methods for the company_identify platform.
   */
  get companyIdentify(): CompanyIdentifyNamespace {
    return (this._namespaces["companyIdentify"] ??=
      new CompanyIdentifyNamespace(this._core)) as CompanyIdentifyNamespace;
  }

  /**
   * Typed methods for the company_search platform.
   */
  get companySearch(): CompanySearchNamespace {
    return (this._namespaces["companySearch"] ??= new CompanySearchNamespace(
      this._core,
    )) as CompanySearchNamespace;
  }

  /**
   * Typed methods for the congress platform.
   */
  get congress(): CongressNamespace {
    return (this._namespaces["congress"] ??= new CongressNamespace(
      this._core,
    )) as CongressNamespace;
  }

  /**
   * Typed methods for the contact_enrichment platform.
   */
  get contactEnrichment(): ContactEnrichmentNamespace {
    return (this._namespaces["contactEnrichment"] ??=
      new ContactEnrichmentNamespace(this._core)) as ContactEnrichmentNamespace;
  }

  /**
   * Typed methods for the douyin platform.
   */
  get douyin(): DouyinNamespace {
    return (this._namespaces["douyin"] ??= new DouyinNamespace(
      this._core,
    )) as DouyinNamespace;
  }

  /**
   * Typed methods for the duckduckgo platform.
   */
  get duckduckgo(): DuckduckgoNamespace {
    return (this._namespaces["duckduckgo"] ??= new DuckduckgoNamespace(
      this._core,
    )) as DuckduckgoNamespace;
  }

  /**
   * Typed methods for the ebay platform.
   */
  get ebay(): EbayNamespace {
    return (this._namespaces["ebay"] ??= new EbayNamespace(
      this._core,
    )) as EbayNamespace;
  }

  /**
   * Typed methods for the email platform.
   */
  get email(): EmailNamespace {
    return (this._namespaces["email"] ??= new EmailNamespace(
      this._core,
    )) as EmailNamespace;
  }

  /**
   * Typed methods for the email_finding platform.
   */
  get emailFinding(): EmailFindingNamespace {
    return (this._namespaces["emailFinding"] ??= new EmailFindingNamespace(
      this._core,
    )) as EmailFindingNamespace;
  }

  /**
   * Typed methods for the email_verification platform.
   */
  get emailVerification(): EmailVerificationNamespace {
    return (this._namespaces["emailVerification"] ??=
      new EmailVerificationNamespace(this._core)) as EmailVerificationNamespace;
  }

  /**
   * Typed methods for the etsy platform.
   */
  get etsy(): EtsyNamespace {
    return (this._namespaces["etsy"] ??= new EtsyNamespace(
      this._core,
    )) as EtsyNamespace;
  }

  /**
   * Typed methods for the facebook platform.
   */
  get facebook(): FacebookNamespace {
    return (this._namespaces["facebook"] ??= new FacebookNamespace(
      this._core,
    )) as FacebookNamespace;
  }

  /**
   * Typed methods for the fiverr platform.
   */
  get fiverr(): FiverrNamespace {
    return (this._namespaces["fiverr"] ??= new FiverrNamespace(
      this._core,
    )) as FiverrNamespace;
  }

  /**
   * Typed methods for the g2 platform.
   */
  get g2(): G2Namespace {
    return (this._namespaces["g2"] ??= new G2Namespace(
      this._core,
    )) as G2Namespace;
  }

  /**
   * Typed methods for the gemini platform.
   */
  get gemini(): GeminiNamespace {
    return (this._namespaces["gemini"] ??= new GeminiNamespace(
      this._core,
    )) as GeminiNamespace;
  }

  /**
   * Typed methods for the github platform.
   */
  get github(): GithubNamespace {
    return (this._namespaces["github"] ??= new GithubNamespace(
      this._core,
    )) as GithubNamespace;
  }

  /**
   * Typed methods for the glassdoor platform.
   */
  get glassdoor(): GlassdoorNamespace {
    return (this._namespaces["glassdoor"] ??= new GlassdoorNamespace(
      this._core,
    )) as GlassdoorNamespace;
  }

  /**
   * Typed methods for the google platform.
   */
  get google(): GoogleNamespace {
    return (this._namespaces["google"] ??= new GoogleNamespace(
      this._core,
    )) as GoogleNamespace;
  }

  /**
   * Typed methods for the google_ads platform.
   */
  get googleAds(): GoogleAdsNamespace {
    return (this._namespaces["googleAds"] ??= new GoogleAdsNamespace(
      this._core,
    )) as GoogleAdsNamespace;
  }

  /**
   * Typed methods for the google_finance platform.
   */
  get googleFinance(): GoogleFinanceNamespace {
    return (this._namespaces["googleFinance"] ??= new GoogleFinanceNamespace(
      this._core,
    )) as GoogleFinanceNamespace;
  }

  /**
   * Typed methods for the google_flights platform.
   */
  get googleFlights(): GoogleFlightsNamespace {
    return (this._namespaces["googleFlights"] ??= new GoogleFlightsNamespace(
      this._core,
    )) as GoogleFlightsNamespace;
  }

  /**
   * Typed methods for the google_hotels platform.
   */
  get googleHotels(): GoogleHotelsNamespace {
    return (this._namespaces["googleHotels"] ??= new GoogleHotelsNamespace(
      this._core,
    )) as GoogleHotelsNamespace;
  }

  /**
   * Typed methods for the google_shopping platform.
   */
  get googleShopping(): GoogleShoppingNamespace {
    return (this._namespaces["googleShopping"] ??= new GoogleShoppingNamespace(
      this._core,
    )) as GoogleShoppingNamespace;
  }

  /**
   * Typed methods for the ground_travel platform.
   */
  get groundTravel(): GroundTravelNamespace {
    return (this._namespaces["groundTravel"] ??= new GroundTravelNamespace(
      this._core,
    )) as GroundTravelNamespace;
  }

  /**
   * Typed methods for the hackernews platform.
   */
  get hackernews(): HackernewsNamespace {
    return (this._namespaces["hackernews"] ??= new HackernewsNamespace(
      this._core,
    )) as HackernewsNamespace;
  }

  /**
   * Typed methods for the ikea platform.
   */
  get ikea(): IkeaNamespace {
    return (this._namespaces["ikea"] ??= new IkeaNamespace(
      this._core,
    )) as IkeaNamespace;
  }

  /**
   * Typed methods for the indeed platform.
   */
  get indeed(): IndeedNamespace {
    return (this._namespaces["indeed"] ??= new IndeedNamespace(
      this._core,
    )) as IndeedNamespace;
  }

  /**
   * Typed methods for the instagram platform.
   */
  get instagram(): InstagramNamespace {
    return (this._namespaces["instagram"] ??= new InstagramNamespace(
      this._core,
    )) as InstagramNamespace;
  }

  /**
   * Typed methods for the job_search platform.
   */
  get jobSearch(): JobSearchNamespace {
    return (this._namespaces["jobSearch"] ??= new JobSearchNamespace(
      this._core,
    )) as JobSearchNamespace;
  }

  /**
   * Typed methods for the levels platform.
   */
  get levels(): LevelsNamespace {
    return (this._namespaces["levels"] ??= new LevelsNamespace(
      this._core,
    )) as LevelsNamespace;
  }

  /**
   * Typed methods for the linkedin platform.
   */
  get linkedin(): LinkedinNamespace {
    return (this._namespaces["linkedin"] ??= new LinkedinNamespace(
      this._core,
    )) as LinkedinNamespace;
  }

  /**
   * Typed methods for the linktree platform.
   */
  get linktree(): LinktreeNamespace {
    return (this._namespaces["linktree"] ??= new LinktreeNamespace(
      this._core,
    )) as LinktreeNamespace;
  }

  /**
   * Typed methods for the maps platform.
   */
  get maps(): MapsNamespace {
    return (this._namespaces["maps"] ??= new MapsNamespace(
      this._core,
    )) as MapsNamespace;
  }

  /**
   * Typed methods for the mercari platform.
   */
  get mercari(): MercariNamespace {
    return (this._namespaces["mercari"] ??= new MercariNamespace(
      this._core,
    )) as MercariNamespace;
  }

  /**
   * Typed methods for the mobile_phone platform.
   */
  get mobilePhone(): MobilePhoneNamespace {
    return (this._namespaces["mobilePhone"] ??= new MobilePhoneNamespace(
      this._core,
    )) as MobilePhoneNamespace;
  }

  /**
   * Typed methods for the naver platform.
   */
  get naver(): NaverNamespace {
    return (this._namespaces["naver"] ??= new NaverNamespace(
      this._core,
    )) as NaverNamespace;
  }

  /**
   * Typed methods for the nextdoor platform.
   */
  get nextdoor(): NextdoorNamespace {
    return (this._namespaces["nextdoor"] ??= new NextdoorNamespace(
      this._core,
    )) as NextdoorNamespace;
  }

  /**
   * Typed methods for the people_search platform.
   */
  get peopleSearch(): PeopleSearchNamespace {
    return (this._namespaces["peopleSearch"] ??= new PeopleSearchNamespace(
      this._core,
    )) as PeopleSearchNamespace;
  }

  /**
   * Typed methods for the perplexity platform.
   */
  get perplexity(): PerplexityNamespace {
    return (this._namespaces["perplexity"] ??= new PerplexityNamespace(
      this._core,
    )) as PerplexityNamespace;
  }

  /**
   * Typed methods for the person platform.
   */
  get person(): PersonNamespace {
    return (this._namespaces["person"] ??= new PersonNamespace(
      this._core,
    )) as PersonNamespace;
  }

  /**
   * Typed methods for the person_enrichment platform.
   */
  get personEnrichment(): PersonEnrichmentNamespace {
    return (this._namespaces["personEnrichment"] ??=
      new PersonEnrichmentNamespace(this._core)) as PersonEnrichmentNamespace;
  }

  /**
   * Typed methods for the pexels platform.
   */
  get pexels(): PexelsNamespace {
    return (this._namespaces["pexels"] ??= new PexelsNamespace(
      this._core,
    )) as PexelsNamespace;
  }

  /**
   * Typed methods for the pinterest platform.
   */
  get pinterest(): PinterestNamespace {
    return (this._namespaces["pinterest"] ??= new PinterestNamespace(
      this._core,
    )) as PinterestNamespace;
  }

  /**
   * Typed methods for the playstore platform.
   */
  get playstore(): PlaystoreNamespace {
    return (this._namespaces["playstore"] ??= new PlaystoreNamespace(
      this._core,
    )) as PlaystoreNamespace;
  }

  /**
   * Typed methods for the polymarket platform.
   */
  get polymarket(): PolymarketNamespace {
    return (this._namespaces["polymarket"] ??= new PolymarketNamespace(
      this._core,
    )) as PolymarketNamespace;
  }

  /**
   * Typed methods for the property_records platform.
   */
  get propertyRecords(): PropertyRecordsNamespace {
    return (this._namespaces["propertyRecords"] ??=
      new PropertyRecordsNamespace(this._core)) as PropertyRecordsNamespace;
  }

  /**
   * Typed methods for the realtor platform.
   */
  get realtor(): RealtorNamespace {
    return (this._namespaces["realtor"] ??= new RealtorNamespace(
      this._core,
    )) as RealtorNamespace;
  }

  /**
   * Typed methods for the reddit platform.
   */
  get reddit(): RedditNamespace {
    return (this._namespaces["reddit"] ??= new RedditNamespace(
      this._core,
    )) as RedditNamespace;
  }

  /**
   * Typed methods for the redfin platform.
   */
  get redfin(): RedfinNamespace {
    return (this._namespaces["redfin"] ??= new RedfinNamespace(
      this._core,
    )) as RedfinNamespace;
  }

  /**
   * Typed methods for the rednote platform.
   */
  get rednote(): RednoteNamespace {
    return (this._namespaces["rednote"] ??= new RednoteNamespace(
      this._core,
    )) as RednoteNamespace;
  }

  /**
   * Typed methods for the samsclub platform.
   */
  get samsclub(): SamsclubNamespace {
    return (this._namespaces["samsclub"] ??= new SamsclubNamespace(
      this._core,
    )) as SamsclubNamespace;
  }

  /**
   * Typed methods for the sec platform.
   */
  get sec(): SecNamespace {
    return (this._namespaces["sec"] ??= new SecNamespace(
      this._core,
    )) as SecNamespace;
  }

  /**
   * Typed methods for the semrush platform.
   */
  get semrush(): SemrushNamespace {
    return (this._namespaces["semrush"] ??= new SemrushNamespace(
      this._core,
    )) as SemrushNamespace;
  }

  /**
   * Typed methods for the seo platform.
   */
  get seo(): SeoNamespace {
    return (this._namespaces["seo"] ??= new SeoNamespace(
      this._core,
    )) as SeoNamespace;
  }

  /**
   * Typed methods for the shein platform.
   */
  get shein(): SheinNamespace {
    return (this._namespaces["shein"] ??= new SheinNamespace(
      this._core,
    )) as SheinNamespace;
  }

  /**
   * Typed methods for the shopify platform.
   */
  get shopify(): ShopifyNamespace {
    return (this._namespaces["shopify"] ??= new ShopifyNamespace(
      this._core,
    )) as ShopifyNamespace;
  }

  /**
   * Typed methods for the similarweb platform.
   */
  get similarweb(): SimilarwebNamespace {
    return (this._namespaces["similarweb"] ??= new SimilarwebNamespace(
      this._core,
    )) as SimilarwebNamespace;
  }

  /**
   * Typed methods for the slickdeals platform.
   */
  get slickdeals(): SlickdealsNamespace {
    return (this._namespaces["slickdeals"] ??= new SlickdealsNamespace(
      this._core,
    )) as SlickdealsNamespace;
  }

  /**
   * Typed methods for the snapchat platform.
   */
  get snapchat(): SnapchatNamespace {
    return (this._namespaces["snapchat"] ??= new SnapchatNamespace(
      this._core,
    )) as SnapchatNamespace;
  }

  /**
   * Typed methods for the spotify platform.
   */
  get spotify(): SpotifyNamespace {
    return (this._namespaces["spotify"] ??= new SpotifyNamespace(
      this._core,
    )) as SpotifyNamespace;
  }

  /**
   * Typed methods for the substack platform.
   */
  get substack(): SubstackNamespace {
    return (this._namespaces["substack"] ??= new SubstackNamespace(
      this._core,
    )) as SubstackNamespace;
  }

  /**
   * Typed methods for the target platform.
   */
  get target(): TargetNamespace {
    return (this._namespaces["target"] ??= new TargetNamespace(
      this._core,
    )) as TargetNamespace;
  }

  /**
   * Typed methods for the technographics platform.
   */
  get technographics(): TechnographicsNamespace {
    return (this._namespaces["technographics"] ??= new TechnographicsNamespace(
      this._core,
    )) as TechnographicsNamespace;
  }

  /**
   * Typed methods for the telegram platform.
   */
  get telegram(): TelegramNamespace {
    return (this._namespaces["telegram"] ??= new TelegramNamespace(
      this._core,
    )) as TelegramNamespace;
  }

  /**
   * Typed methods for the temu platform.
   */
  get temu(): TemuNamespace {
    return (this._namespaces["temu"] ??= new TemuNamespace(
      this._core,
    )) as TemuNamespace;
  }

  /**
   * Typed methods for the threads platform.
   */
  get threads(): ThreadsNamespace {
    return (this._namespaces["threads"] ??= new ThreadsNamespace(
      this._core,
    )) as ThreadsNamespace;
  }

  /**
   * Typed methods for the tiktok platform.
   */
  get tiktok(): TiktokNamespace {
    return (this._namespaces["tiktok"] ??= new TiktokNamespace(
      this._core,
    )) as TiktokNamespace;
  }

  /**
   * Typed methods for the tiktok_shop platform.
   */
  get tiktokShop(): TiktokShopNamespace {
    return (this._namespaces["tiktokShop"] ??= new TiktokShopNamespace(
      this._core,
    )) as TiktokShopNamespace;
  }

  /**
   * Typed methods for the tripadvisor platform.
   */
  get tripadvisor(): TripadvisorNamespace {
    return (this._namespaces["tripadvisor"] ??= new TripadvisorNamespace(
      this._core,
    )) as TripadvisorNamespace;
  }

  /**
   * Typed methods for the trustpilot platform.
   */
  get trustpilot(): TrustpilotNamespace {
    return (this._namespaces["trustpilot"] ??= new TrustpilotNamespace(
      this._core,
    )) as TrustpilotNamespace;
  }

  /**
   * Typed methods for the truthsocial platform.
   */
  get truthsocial(): TruthsocialNamespace {
    return (this._namespaces["truthsocial"] ??= new TruthsocialNamespace(
      this._core,
    )) as TruthsocialNamespace;
  }

  /**
   * Typed methods for the twitch platform.
   */
  get twitch(): TwitchNamespace {
    return (this._namespaces["twitch"] ??= new TwitchNamespace(
      this._core,
    )) as TwitchNamespace;
  }

  /**
   * Typed methods for the twitter platform.
   */
  get twitter(): TwitterNamespace {
    return (this._namespaces["twitter"] ??= new TwitterNamespace(
      this._core,
    )) as TwitterNamespace;
  }

  /**
   * Typed methods for the unsplash platform.
   */
  get unsplash(): UnsplashNamespace {
    return (this._namespaces["unsplash"] ??= new UnsplashNamespace(
      this._core,
    )) as UnsplashNamespace;
  }

  /**
   * Typed methods for the upwork platform.
   */
  get upwork(): UpworkNamespace {
    return (this._namespaces["upwork"] ??= new UpworkNamespace(
      this._core,
    )) as UpworkNamespace;
  }

  /**
   * Typed methods for the vrbo platform.
   */
  get vrbo(): VrboNamespace {
    return (this._namespaces["vrbo"] ??= new VrboNamespace(
      this._core,
    )) as VrboNamespace;
  }

  /**
   * Typed methods for the walmart platform.
   */
  get walmart(): WalmartNamespace {
    return (this._namespaces["walmart"] ??= new WalmartNamespace(
      this._core,
    )) as WalmartNamespace;
  }

  /**
   * Typed methods for the web platform.
   */
  get web(): WebNamespace {
    return (this._namespaces["web"] ??= new WebNamespace(
      this._core,
    )) as WebNamespace;
  }

  /**
   * Typed methods for the wechat platform.
   */
  get wechat(): WechatNamespace {
    return (this._namespaces["wechat"] ??= new WechatNamespace(
      this._core,
    )) as WechatNamespace;
  }

  /**
   * Typed methods for the weibo platform.
   */
  get weibo(): WeiboNamespace {
    return (this._namespaces["weibo"] ??= new WeiboNamespace(
      this._core,
    )) as WeiboNamespace;
  }

  /**
   * Typed methods for the workday platform.
   */
  get workday(): WorkdayNamespace {
    return (this._namespaces["workday"] ??= new WorkdayNamespace(
      this._core,
    )) as WorkdayNamespace;
  }

  /**
   * Typed methods for the yahoo_finance platform.
   */
  get yahooFinance(): YahooFinanceNamespace {
    return (this._namespaces["yahooFinance"] ??= new YahooFinanceNamespace(
      this._core,
    )) as YahooFinanceNamespace;
  }

  /**
   * Typed methods for the yandex platform.
   */
  get yandex(): YandexNamespace {
    return (this._namespaces["yandex"] ??= new YandexNamespace(
      this._core,
    )) as YandexNamespace;
  }

  /**
   * Typed methods for the yelp platform.
   */
  get yelp(): YelpNamespace {
    return (this._namespaces["yelp"] ??= new YelpNamespace(
      this._core,
    )) as YelpNamespace;
  }

  /**
   * Typed methods for the youtube platform.
   */
  get youtube(): YoutubeNamespace {
    return (this._namespaces["youtube"] ??= new YoutubeNamespace(
      this._core,
    )) as YoutubeNamespace;
  }

  /**
   * Typed methods for the zhihu platform.
   */
  get zhihu(): ZhihuNamespace {
    return (this._namespaces["zhihu"] ??= new ZhihuNamespace(
      this._core,
    )) as ZhihuNamespace;
  }

  /**
   * Typed methods for the zillow platform.
   */
  get zillow(): ZillowNamespace {
    return (this._namespaces["zillow"] ??= new ZillowNamespace(
      this._core,
    )) as ZillowNamespace;
  }
}
