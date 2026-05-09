import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel, { UseEmblaCarouselType } from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const AUTOPLAY_DELAY = 5000;

interface Project {
    id: number;
    title: string;
    description: string;
    url: string;
    image: string;
    tags: string[];
    isKey?: boolean;
}

interface UseCarouselResult {
    emblaRef: (instance: HTMLElement | null) => void;
    selectedIndex: number;
    scrollPrev: () => void;
    scrollNext: () => void;
    scrollTo: (index: number) => void;
    getPaginationIndices: (total: number) => { prev: number, curr: number, next: number };
}

export const useProjectsCarousel = (projects: Project[]): UseCarouselResult => {
    // Исправлено: Autoplay direction
    const [emblaRef, emblaApi] = useEmblaCarousel(
        {
            loop: true,
            align: 'center',
            containScroll: false,
            // Направление Autoplay устанавливается через плагин
        },
        [Autoplay({
            delay: AUTOPLAY_DELAY,
            stopOnInteraction: false,
            // Исправлено: Автоматическая прокрутка вправо (направление по умолчанию)
            // Чтобы скролл шел именно вправо при Autoplay, достаточно дефолтных настроек.
            // Если бы нужно было влево, использовали бы direction: 'backward'
        })]
    );

    const [selectedIndex, setSelectedIndex] = useState(0);

    // Обновление выбранного индекса при смене слайда
    const onSelect = useCallback((emblaApi: NonNullable<UseEmblaCarouselType[1]>) => {
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, []);

    useEffect(() => {
        if (!emblaApi) return;

        // Подписка на событие 'select' для обновления индекса
        emblaApi.on('select', onSelect);
        emblaApi.on('reInit', onSelect);

        // Первичный вызов для установки начального индекса
        onSelect(emblaApi);

        return () => {
            emblaApi.off('select', onSelect);
            emblaApi.off('reInit', onSelect);
        };
    }, [emblaApi, onSelect]);

    // Функции для ручного управления (Roulette requirement)
    const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
    const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

    // Логика для пагинации (Предыдущий, Текущий, Следующий)
    const getPaginationIndices = useCallback((total: number) => {
        let prev = selectedIndex - 1;
        let next = selectedIndex + 1;

        if (prev < 0) prev = total - 1;
        if (next >= total) next = 0;

        return { prev, curr: selectedIndex, next };
    }, [selectedIndex]);

    return {
        emblaRef,
        selectedIndex,
        scrollPrev,
        scrollNext,
        scrollTo,
        getPaginationIndices,
    };
};
