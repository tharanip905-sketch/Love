"use client";

import React, { useEffect, useState } from "react";
import {
  DEFAULT_LETTERS,
  DEFAULT_PHOTOS,
  DEFAULT_SECRETS,
  DEFAULT_SETTINGS,
  DEFAULT_TIMELINE,
  DEFAULT_WISHES,
} from "@/lib/defaultData";
import {
  loadScrapbookData,
  resetScrapbookData,
  saveAllScrapbookData,
  saveLetters,
  savePhotos,
  saveSettings,
  saveWishes,
  ScrapbookDataState,
} from "@/lib/storage";
import {
  BirthdayWish,
  LoveLetter,
  MemoryCategory,
  PhotoMemory,
} from "@/types/memory";
import { FloatingAtmosphere } from "@/components/Decorations";
import { LoadingCurtain } from "@/components/LoadingCurtain";
import { Navbar } from "@/components/Navbar";
import { WelcomeHero } from "@/components/WelcomeHero";
import { MemorySlideshow } from "@/components/MemorySlideshow";
import { BirthdayWishesSection } from "@/components/BirthdayWishesSection";
import { OurMemoriesSection } from "@/components/OurMemoriesSection";
import { PhotoModals } from "@/components/PhotoModals";
import { LoveLettersSection } from "@/components/LoveLettersSection";
import { SurpriseAndSecretSection } from "@/components/SurpriseAndSecretSection";
import { MusicPlayer } from "@/components/MusicPlayer";
import { FinalSection } from "@/components/FinalSection";
import { BackupSettingsModal } from "@/components/BackupSettingsModal";

export default function HomePage() {
  const [loadingCurtain, setLoadingCurtain] = useState(true);
  const [data, setData] = useState<ScrapbookDataState>({
    photos: DEFAULT_PHOTOS,
    timeline: DEFAULT_TIMELINE,
    letters: DEFAULT_LETTERS,
    secrets: DEFAULT_SECRETS,
    wishes: DEFAULT_WISHES,
    settings: DEFAULT_SETTINGS,
  });

  const [selectedPhoto, setSelectedPhoto] = useState<PhotoMemory | null>(null);
  const [addPhotoModalOpen, setAddPhotoModalOpen] = useState(false);
  const [defaultAddCategory, setDefaultAddCategory] =
    useState<MemoryCategory>("Beautiful Moments");
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (active) setLoadingCurtain(false);
    }, 1250);

    void loadScrapbookData().then((loaded) => {
      if (active) setData(loaded);
    });

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Photo CRUD
  const handleAddPhoto = (photo: PhotoMemory) => {
    setData((prev) => {
      const photos = [photo, ...prev.photos];
      void savePhotos(photos);
      return { ...prev, photos };
    });
  };

  const handleUpdatePhoto = (updated: PhotoMemory) => {
    setData((prev) => {
      const photos = prev.photos.map((p) =>
        p.id === updated.id ? updated : p
      );
      void savePhotos(photos);
      return { ...prev, photos };
    });
  };

  const handleDeletePhoto = (id: string) => {
    setData((prev) => {
      const photos = prev.photos.filter((p) => p.id !== id);
      void savePhotos(photos);
      return { ...prev, photos };
    });
  };

  // Letters CRUD
  const handleUpdateLetter = (updated: LoveLetter) => {
    setData((prev) => {
      const letters = prev.letters.map((l) =>
        l.id === updated.id ? updated : l
      );
      void saveLetters(letters);
      return { ...prev, letters };
    });
  };

  const handleAddLetter = (letter: LoveLetter) => {
    setData((prev) => {
      const letters = [...prev.letters, letter];
      void saveLetters(letters);
      return { ...prev, letters };
    });
  };

  const handleDeleteLetter = (id: string) => {
    setData((prev) => {
      const letters = prev.letters.filter((l) => l.id !== id);
      void saveLetters(letters);
      return { ...prev, letters };
    });
  };

  // Birthday Wishes CRUD
  const handleAddWish = (wish: BirthdayWish) => {
    setData((prev) => {
      const wishes = [wish, ...prev.wishes];
      void saveWishes(wishes);
      return { ...prev, wishes };
    });
  };

  const handleDeleteWish = (id: string) => {
    setData((prev) => {
      const wishes = prev.wishes.filter((w) => w.id !== id);
      void saveWishes(wishes);
      return { ...prev, wishes };
    });
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <LoadingCurtain isVisible={loadingCurtain} />

      <FloatingAtmosphere enabled={data.settings.floatingAnimations} />

      <Navbar
        floatingAnimations={data.settings.floatingAnimations}
        onToggleAnimations={() => {
          setData((prev) => {
            const settings = {
              ...prev.settings,
              floatingAnimations: !prev.settings.floatingAnimations,
            };
            void saveSettings(settings);
            return { ...prev, settings };
          });
        }}
        onOpenBackupModal={() => setSettingsModalOpen(true)}
      />

      <WelcomeHero
        featuredPhotos={data.photos}
        onExplore={() => scrollToSection("memories")}
      />

      <MemorySlideshow
        photos={data.photos}
        onSelectPhoto={(photo) => setSelectedPhoto(photo)}
      />

      <BirthdayWishesSection
        wishes={data.wishes}
        onAddWish={handleAddWish}
        onDeleteWish={handleDeleteWish}
      />

      <OurMemoriesSection
        photos={data.photos}
        onSelectPhoto={(photo) => setSelectedPhoto(photo)}
        onOpenAddForCategory={(cat) => {
          setDefaultAddCategory(cat);
          setAddPhotoModalOpen(true);
        }}
      />

      <PhotoModals
        photos={data.photos}
        selectedPhoto={selectedPhoto}
        onSelectPhoto={setSelectedPhoto}
        onAddPhoto={handleAddPhoto}
        onUpdatePhoto={handleUpdatePhoto}
        onDeletePhoto={handleDeletePhoto}
        addModalOpen={addPhotoModalOpen}
        setAddModalOpen={setAddPhotoModalOpen}
        defaultAddCategory={defaultAddCategory}
      />

      <LoveLettersSection
        letters={data.letters}
        onUpdateLetter={handleUpdateLetter}
        onAddLetter={handleAddLetter}
        onDeleteLetter={handleDeleteLetter}
      />

      <SurpriseAndSecretSection />

      <FinalSection onRelive={() => scrollToSection("welcome")} />

      <MusicPlayer
        customMusicName={data.settings.customMusicName}
        customMusicDataUrl={data.settings.customMusicDataUrl}
        onSaveCustomMusic={(customMusicName, customMusicDataUrl) => {
          setData((prev) => {
            const settings = {
              ...prev.settings,
              customMusicName,
              customMusicDataUrl,
            };
            void saveSettings(settings);
            return { ...prev, settings };
          });
        }}
      />

      <BackupSettingsModal
        open={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        data={data}
        onImportData={(imported) => {
          const normalized: ScrapbookDataState = {
            ...imported,
            wishes: imported.wishes ?? DEFAULT_WISHES,
          };
          setData(normalized);
          void saveAllScrapbookData(normalized);
        }}
        onResetAll={() => {
          void resetScrapbookData().then((fresh) => setData(fresh));
        }}
      />
    </main>
  );
}
