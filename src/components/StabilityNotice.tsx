import { FadeIn } from "./FadeIn";

export function StabilityNotice() {
    return (
        <section
            id="archive-notice"
            className="border-b border-gray-300 bg-gray-100 dark:border-gray-700 dark:bg-gray-800 transition-colors duration-300"
        >
            <FadeIn delay={0.1}>
                <div
                    role="alert"
                    aria-live="polite"
                    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5"
                >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <p className="text-sm sm:text-base text-gray-900 dark:text-gray-100">
                            <strong>Zirco is archived and no longer maintained.</strong>
                        </p>
                        <div className="flex shrink-0 gap-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                            <a
                                href="https://github.com/zirco-lang/zrc/releases/tag/v1.0.0"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline underline-offset-4 hover:text-black dark:hover:text-white"
                            >
                                Release notes
                            </a>
                            <a
                                href="https://logandevine.com/posts/zirco-1-0-saying-goodbye/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline underline-offset-4 hover:text-black dark:hover:text-white"
                            >
                                Announcement
                            </a>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </section>
    );
}
