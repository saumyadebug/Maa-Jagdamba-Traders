import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AccessibilityInfo, Animated, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  radii,
  shadows,
  spacing,
  zIndex,
} from "@/theme/tokens";

export type ToastTone = "info" | "success" | "error";

type ToastValue = {
  /** Shows an auto-dismissing message bar above the bottom of the screen. */
  show: (message: string, tone?: ToastTone) => void;
};

const ToastContext = createContext<ToastValue | null>(null);

/** Access the toast host; must be rendered inside a ToastProvider. */
export function useToast(): ToastValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

export type ToastProviderProps = {
  children: ReactNode;
};

/** App-wide toast host: keeps the latest message and auto-dismisses it after 3s. */
export function ToastProvider({ children }: ToastProviderProps) {
  const [toast, setToast] = useState<{ message: string; tone: ToastTone } | null>(null);

  const show = useCallback((message: string, tone: ToastTone = "info") => {
    setToast({ message, tone });
  }, []);

  const value = useMemo(() => ({ show }), [show]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={value}>
      <View style={styles.host}>
        {children}
        {toast ? <Toast message={toast.message} tone={toast.tone} /> : null}
      </View>
    </ToastContext.Provider>
  );
}

export type ToastProps = {
  message: string;
  tone?: ToastTone;
};

/** Presentational toast bar used by ToastProvider (fade-in, polite live region). */
export function Toast({ message, tone = "info" }: ToastProps) {
  const insets = useSafeAreaInsets();
  const [opacity] = useState(() => new Animated.Value(0));
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (!cancelled) setReduceMotion(enabled);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      // Show instantly when the system asks for reduced motion.
      opacity.setValue(1);
      return undefined;
    }
    const animation = Animated.timing(opacity, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [opacity, reduceMotion]);

  return (
    <Animated.View
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
      accessibilityLabel={message}
      style={[styles.toast, toneStyles[tone], { opacity, bottom: insets.bottom + spacing.xl }]}
    >
      <Text style={styles.message}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  host: { flex: 1 },
  toast: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    zIndex: zIndex.toast,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    ...shadows.md,
  },
  message: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.white,
    textAlign: "center",
  },
});

const toneStyles: Record<ToastTone, { backgroundColor: string }> = {
  info: { backgroundColor: colors.primary },
  // Darker tones so white message text clears WCAG AA (5.02:1 / 6.47:1).
  success: { backgroundColor: colors.successText },
  error: { backgroundColor: colors.errorText },
};
