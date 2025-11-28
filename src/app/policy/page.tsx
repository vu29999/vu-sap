
"use client";
import Container from "@/components/layout/Container";
import Breadcrumb from "@/components/layout/Breadcrumb/Breadcrumb";

// export const hideSidebar = true;

export default function Policy() {

    return (
        <section>
            <Container>
                <div className="min-h-[calc(100vh-12rem)] bg-[#f7f7f7]">
                    <div className="max-w-[950px] mx-auto">
                        <Breadcrumb title="개인정보 처리방침" />
                        <div className="p-[2.4rem] bg-neutral-10 border border-neutral-30">
                            <h4 className="text-sx-h4 font-medium mb-[2.4rem]">개인정보 처리방침</h4>
                            <div className="mb-[2.4rem]">
                                <h4 className="text-sx-h4 font-semibold">General code of conduct</h4>
                                <p className="text-sx-p">The Figma Forum is a place for our community (that’s you!) to connect, ask and answer questions, share feedback, and collaborate. We want to make sure this space stays organized and that conversations stay constructive.</p>
                            </div>
                            <div className="mb-[2.4rem]">
                                <h4 className="text-sx-h4 font-semibold">The Basics</h4>
                                <p className="text-sx-p">By participating in this forum, you agree to adhere to our Code of Conduct. Along with this, we ask that you follow these simple rules:</p>
                            </div>
                            <div className="mb-[2.4rem]">
                                <h4 className="text-sx-h4 font-semibold">Be kind and respectful</h4>
                                <p className="text-sx-p">We encourage healthy debates and constructive conversations. However, harassment, threats, personal attacks, discrimination, or trolling of any kind will not be tolerated. This is a safe space for people of all backgrounds and beliefs.</p>
                            </div>
                            <div className="mb-[2.4rem]">
                                <h4 className="text-sx-h4 font-semibold">Keep it organized</h4>
                                <p className="text-sx-p">Search for similar topics before posting to avoid duplicates, and ensure your post is in the correct category.</p>
                            </div>
                            <div className="mb-[2.4rem]">
                                <h4 className="text-sx-h4 font-semibold">No spam</h4>
                                <p className="text-sx-p">While sharing your work is encouraged, please avoid excessive self-promotion or off-topic posts, unless a dedicated category is provided for that. Flag any spam for our moderators to review by using the reporting function.</p>
                            </div>
                            <div className="mb-[2.4rem]">
                                <h4 className="text-sx-h4 font-semibold">No sharing of private information</h4>
                                <p className="text-sx-p">Please refrain from sharing personal information (telephone numbers, email addresses, etc.) of yourself, other people or companies.</p>
                            </div>
                            <div className="mb-[2.4rem]">
                                <h4 className="text-sx-h4 font-semibold">Moderator actions</h4>
                                <p className="text-sx-p">The Community Support Team reserves the right to change or remove content or to restrict access to individual users, should it be regarded as necessary. Should you disagree with an action taken then please contact a member of the team via private message.</p>
                            </div>
                            <div className="mb-[2.4rem]">
                                <h4 className="text-sx-h4 font-semibold">Cookies</h4>
                                <p className="text-sx-p">A cookie is a small piece of information that is stored on your computer as a file. Cookies enable us to recognize your computer on a subsequent visit. Cookies do not store personal information. We need your permission to use cookies.</p>
                                <h4 className="text-sx-h4 font-semibold">How we use cookies</h4>
                                <p className="text-sx-p">Information we obtain from cookies are used to analyze our community. We use this data to adjust the community to your personal preferences. Finally, when sending information about our products and services, we can take your previous interest for certain pages into account.</p>
                                <h4 className="text-sx-h4 font-semibold">Cookie setting</h4>
                                <p className="text-sx-p">You choose which cookies you want to allow. You can do so by clicking on the “Cookie settings” link in the footer of any page, adjust your preferences and submit. You will then be asked to choose your settings again. There are 3 settings: Basic, Normal and Complete.</p>
                                <ul className="ul-type-dot">
                                    <li>Basic: Functional</li>
                                    <li>Normal: Functional + analytics</li>
                                    <li>Complete: Functional + analytics + social media + embedded videos</li>
                                </ul>
                                <p className="text-sx-p">
                                    Refuse cookies <br />
                                    Don&apos;t you want to use cookies at all? Visit the help pages of your browser to turn off or reject cookies. Be aware, it is possible that not everything works or is displayed correctly when refusing cookies. <br />
                                    Tracking / Analytics <br />
                                    We collect browsing data from you to continuously improve your experience. We will not spam you nor sell it to other parties.

                                </p>
                            </div>


                        </div>

                    </div>
                </div >
            </Container >
        </section >
    );
}
