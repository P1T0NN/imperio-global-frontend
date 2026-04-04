interface UseIntersectionObserverOptions {
	threshold?: number | number[];
	rootMargin?: string;
}

/**
 * Observes an element and calls onIntersecting when it enters the viewport.
 * Returns a cleanup function to unobserve.
 */
export function useIntersectionObserver(
	element: HTMLElement | null | undefined,
	onIntersecting: () => void,
	options: UseIntersectionObserverOptions = {}
): () => void {
	if (!element) return () => {};

	const { threshold = 0.1, rootMargin } = options;

	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry?.isIntersecting) onIntersecting();
		},
		{ threshold, ...(rootMargin !== undefined ? { rootMargin } : {}) }
	);

	observer.observe(element);
	
	return () => observer.unobserve(element);
}
