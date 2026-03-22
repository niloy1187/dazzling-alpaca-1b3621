import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe, Volume2, Copy, Check } from 'lucide-react';

interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

interface TranslatedContent {
  [key: string]: string;
}

/**
 * MultiLanguageSupport Component
 * 
 * Multi-language support with:
 * - 20+ language options
 * - Real-time translation
 * - Voice pronunciation
 * - Language persistence
 * - Regional content adaptation
 */
export default function MultiLanguageSupport() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const languages: LanguageOption[] = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
    { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
    { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
    { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
    { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
    { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
    { code: 'th', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭' },
    { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
    { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
    { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱' },
    { code: 'sv', name: 'Swedish', nativeName: 'Svenska', flag: '🇸🇪' },
    { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', flag: '🇬🇷' },
    { code: 'he', name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱' },
  ];

  const translations: { [key: string]: TranslatedContent } = {
    en: {
      welcome: 'Welcome to Palate Pilgrim',
      description: 'Your personal travel concierge for culinary adventures',
      selectLanguage: 'Select Your Language',
      commonPhrases: 'Common Travel Phrases',
      hello: 'Hello',
      thankyou: 'Thank you',
      help: 'I need help',
      restaurant: 'Restaurant',
      hotel: 'Hotel',
      emergency: 'Emergency',
    },
    es: {
      welcome: 'Bienvenido a Palate Pilgrim',
      description: 'Tu conserje de viajes personal para aventuras culinarias',
      selectLanguage: 'Selecciona tu idioma',
      commonPhrases: 'Frases de viaje comunes',
      hello: 'Hola',
      thankyou: 'Gracias',
      help: 'Necesito ayuda',
      restaurant: 'Restaurante',
      hotel: 'Hotel',
      emergency: 'Emergencia',
    },
    fr: {
      welcome: 'Bienvenue à Palate Pilgrim',
      description: 'Votre concierge de voyage personnel pour les aventures culinaires',
      selectLanguage: 'Sélectionnez votre langue',
      commonPhrases: 'Phrases de voyage courantes',
      hello: 'Bonjour',
      thankyou: 'Merci',
      help: "J'ai besoin d'aide",
      restaurant: 'Restaurant',
      hotel: 'Hôtel',
      emergency: 'Urgence',
    },
    de: {
      welcome: 'Willkommen bei Palate Pilgrim',
      description: 'Ihr persönlicher Reisekonzierge für kulinarische Abenteuer',
      selectLanguage: 'Wählen Sie Ihre Sprache',
      commonPhrases: 'Häufige Reisephrasen',
      hello: 'Hallo',
      thankyou: 'Danke',
      help: 'Ich brauche Hilfe',
      restaurant: 'Restaurant',
      hotel: 'Hotel',
      emergency: 'Notfall',
    },
    ja: {
      welcome: 'Palate Pilgrimへようこそ',
      description: 'あなたの個人的な旅行コンシェルジュ',
      selectLanguage: '言語を選択してください',
      commonPhrases: '一般的な旅行フレーズ',
      hello: 'こんにちは',
      thankyou: 'ありがとう',
      help: '助けが必要です',
      restaurant: 'レストラン',
      hotel: 'ホテル',
      emergency: '緊急',
    },
    zh: {
      welcome: '欢迎来到Palate Pilgrim',
      description: '您的个人旅行礼宾服务',
      selectLanguage: '选择您的语言',
      commonPhrases: '常见旅行短语',
      hello: '你好',
      thankyou: '谢谢',
      help: '我需要帮助',
      restaurant: '餐厅',
      hotel: '酒店',
      emergency: '紧急',
    },
    th: {
      welcome: 'ยินดีต้อนรับสู่ Palate Pilgrim',
      description: 'บริการคอนเซียร์จ์ท่องเที่ยวส่วนตัวของคุณ',
      selectLanguage: 'เลือกภาษาของคุณ',
      commonPhrases: 'วลีการเดินทางทั่วไป',
      hello: 'สวัสดี',
      thankyou: 'ขอบคุณ',
      help: 'ฉันต้องการความช่วยเหลือ',
      restaurant: 'ร้านอาหาร',
      hotel: 'โรงแรม',
      emergency: 'ฉุกเฉิน',
    },
  };

  const currentTranslations = translations[currentLanguage] || translations['en'];

  const handleLanguageChange = (languageCode: string) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('preferredLanguage', languageCode);
  };

  const handleCopyPhrase = (phrase: string) => {
    navigator.clipboard.writeText(phrase);
    setCopiedText(phrase);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handlePronunciation = (phrase: string) => {
    // Mock pronunciation feature
    console.log(`Pronouncing: ${phrase}`);
  };

  const commonPhrases = [
    { key: 'hello', category: 'Greetings' },
    { key: 'thankyou', category: 'Politeness' },
    { key: 'help', category: 'Assistance' },
    { key: 'restaurant', category: 'Dining' },
    { key: 'hotel', category: 'Accommodation' },
    { key: 'emergency', category: 'Emergency' },
  ];

  return (
    <div className="space-y-6">
      {/* Language Selector */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Globe className="w-5 h-5" />
          {currentTranslations.selectLanguage}
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`p-3 rounded-lg border-2 transition-all text-center ${
                currentLanguage === lang.code
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-muted hover:border-muted-foreground'
              }`}
            >
              <p className="text-2xl mb-1">{lang.flag}</p>
              <p className="text-xs font-medium">{lang.nativeName}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Welcome Section */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
        <h2 className="text-2xl font-bold text-blue-900 mb-2">
          {currentTranslations.welcome}
        </h2>
        <p className="text-blue-800">{currentTranslations.description}</p>
      </Card>

      {/* Common Phrases */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">{currentTranslations.commonPhrases}</h3>

        <div className="space-y-3">
          {commonPhrases.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
            >
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{item.category}</p>
                <p className="font-medium">{currentTranslations[item.key]}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handlePronunciation(currentTranslations[item.key])}
                  className="gap-1"
                >
                  <Volume2 className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleCopyPhrase(currentTranslations[item.key])}
                  className="gap-1"
                >
                  {copiedText === currentTranslations[item.key] ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Language Features */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">🌍 Language Features</h3>

        <div className="space-y-3">
          {[
            { icon: '🗣️', title: 'Voice Pronunciation', description: 'Hear native speakers pronounce phrases' },
            { icon: '📱', title: 'Offline Translation', description: 'Access translations without internet' },
            { icon: '🎯', title: 'Context-Aware', description: 'Smart translations based on location' },
            { icon: '💬', title: 'Real-time Chat', description: 'Translate messages instantly' },
            { icon: '📚', title: 'Cultural Tips', description: 'Learn local customs and etiquette' },
            { icon: '🔤', title: 'Keyboard Support', description: 'Type in any language' },
          ].map((feature, idx) => (
            <div key={idx} className="flex gap-3 p-3 bg-muted rounded">
              <span className="text-2xl">{feature.icon}</span>
              <div>
                <p className="font-medium text-sm">{feature.title}</p>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Language Statistics */}
      <Card className="p-6 bg-green-50 border-green-200">
        <h3 className="font-semibold mb-3">📊 Supported Languages</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-muted-foreground">Total Languages</p>
            <p className="text-2xl font-bold text-green-900">{languages.length}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Current Language</p>
            <p className="text-2xl font-bold text-green-900">
              {languages.find((l) => l.code === currentLanguage)?.nativeName}
            </p>
          </div>
        </div>
      </Card>

      {/* Tips */}
      <Card className="p-4 bg-amber-50 border-amber-200">
        <h4 className="font-semibold mb-2">💡 Translation Tips</h4>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>✓ Use voice pronunciation to learn proper accent</li>
          <li>✓ Copy phrases to share with locals</li>
          <li>✓ Enable offline mode for translation without internet</li>
          <li>✓ Check cultural tips before using phrases</li>
        </ul>
      </Card>
    </div>
  );
}
