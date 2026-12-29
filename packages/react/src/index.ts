export { Button, ButtonGroup } from "./components/ui/Button";
export type { ButtonProps, ButtonGroupProps } from "./components/ui/Button";

export { Input, Textarea, Select, FormRow } from "./components/forms/Input";
export { SchemaForm } from "./components/forms/SchemaForm";
export type { SchemaFormProps, FieldSchema } from "./components/forms/SchemaForm";
export { Upload } from "./components/forms/Upload";
export type { UploadProps } from "./components/forms/Upload";
export { Combobox } from "./components/forms/Combobox";
export type { ComboboxProps, ComboboxOption } from "./components/forms/Combobox";
export type { InputProps, TextareaProps, SelectProps, FormRowProps } from "./components/forms/Input";

export { Card, CardHeader, CardContent, CardFooter, StatCard } from "./components/display/Card";
export { ArticleView, ArticleEditor } from "./components/display/Article";
export { Accordion } from "./components/display/Accordion";
export type { AccordionProps, AccordionItem } from "./components/display/Accordion";
export type { ArticleViewProps, ArticleEditorProps, ArticleMeta, ArticleAuthor } from "./components/display/Article";
export type { CardProps, CardHeaderProps, CardContentProps, CardFooterProps, StatCardProps } from "./components/display/Card";

export { Table, SimpleTable, CellText } from "./components/data/Table";
export type { TableProps, TableColumn, SimpleTableProps, CellTextProps } from "./components/data/Table";
export { EditableTable } from "./components/data/EditableTable";
export { AdvancedTable } from "./components/data/AdvancedTable";
export type { AdvancedTableProps, Column as AdvancedColumn } from "./components/data/AdvancedTable";
export type { EditableTableProps, EditableColumn, EditableRow } from "./components/data/EditableTable";

export { Toast, ToastContainer, Notice, Badge, Tag, Chip, ChipGroup } from "./components/feedback/Toast";
export { Alert, Result } from "./components/feedback/Alert";
export type { AlertProps, ResultProps } from "./components/feedback/Alert";
export type { ToastProps, ToastContainerProps, NoticeProps, BadgeProps, TagProps, ChipProps, ChipGroupProps } from "./components/feedback/Toast";

export { Header, Footer, Section, Container, Grid } from "./components/layout/Header";
export type { HeaderProps, FooterProps, SectionProps, ContainerProps, GridProps } from "./components/layout/Header";
export { AppShell } from "./components/layout/AppShell";
export type { AppShellProps } from "./components/layout/AppShell";

export { Hero, StatGrid, BadgeOpen } from "./components/layout/Hero";
export type { HeroProps, StatGridProps, BadgeOpenProps } from "./components/layout/Hero";

export { Modal } from "./components/ui/Modal";
export type { ModalProps } from "./components/ui/Modal";
export { ErrorBoundary } from "./components/ui/ErrorBoundary";
export type { ErrorBoundaryProps } from "./components/ui/ErrorBoundary";

export { useToast, useScrollThreshold, useMode, useReveal, useStaggeredReveal, useDisclosure, useToggle, useCounter, useDebouncedValue, useLocalStorage, useMediaQuery, useClipboard, useClickOutside, useInterval } from "./hooks";
export type * from "./types";

export { EGYPT_GOVERNORATES } from "./data/governorates";
export type { Governorate } from "./data/governorates";

export {
  isValidPhone,
  isValidEgyptianMobile,
  isShortEgyptianMobile,
  isValidEmail,
  isValidArabicName,
  isValidEnglishName,
  normalizePhone,
  EGYPT_MOBILE_PREFIXES,
  VALIDATION_RULES,
} from "./data/validation";
export type { ValidationRule } from "./data/validation";
export { parseEgyptianNationalId, isValidEgyptianNationalId, normalizeNationalId } from "./data/nationalId";
export type { ParsedNationalId } from "./data/nationalId";
export { FIELD_PRESETS } from "./data/fieldPresets";
export type { FieldPreset } from "./data/fieldPresets";

export { sanitizeHtml } from "./utils/sanitizeHtml";

export { Checkbox, Radio, RadioGroup, Switch } from "./components/forms/Selection";
export type { CheckboxProps, RadioProps, RadioGroupProps, SwitchProps } from "./components/forms/Selection";

export { Tabs, Menu, Pagination } from "./components/navigation/Navigation";
export { Breadcrumb } from "./components/navigation/Breadcrumb";
export type { BreadcrumbProps, BreadcrumbItem } from "./components/navigation/Breadcrumb";
export { Steps } from "./components/navigation/Steps";
export type { StepsProps, Step } from "./components/navigation/Steps";
export type { TabItem, TabsProps, MenuItem, MenuProps, PaginationProps } from "./components/navigation/Navigation";

export { Skeleton, Progress, EmptyState, ErrorState, Tooltip } from "./components/feedback/Feedback";
export type { SkeletonProps, ProgressProps, EmptyStateProps, ErrorStateProps, TooltipProps } from "./components/feedback/Feedback";

export { Drawer } from "./components/feedback/Drawer";
export type { DrawerProps } from "./components/feedback/Drawer";

export { Divider, Avatar, Search } from "./components/data/Primitives";
export type { DividerProps, AvatarProps, SearchProps } from "./components/data/Primitives";

export { ChartFrame } from "./components/data/ChartFrame";
export type { ChartFrameProps, ChartLegendItem } from "./components/data/ChartFrame";
export { AreaChart, BarChart, DonutChart, LineChart, PieChart, ScatterChart, Sparkline } from "./charts";
export type { AreaChartSeries, BarChartSeries, LineChartSeries, DonutChartCell, PieChartCell } from "./charts";

export { iconMap, getIcon, Icon, iconSizes, getIconSize } from "./icons";
export type { IconName, IconSizeKey } from "./icons";
export {
  WhatsAppIcon,
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  LinkedinIcon,
  XIcon,
} from "./components/icons/brands";
export type { BrandIconProps } from "./components/icons/brands";

/* ---------- Mantine layer (readiness: forms, charts, datatable, notifications) ---------- */
export { SysProvider } from "./provider";
export type { SysProviderProps, SysMode, SysDirection, SysSite } from "./provider";
export { useTheme, ThemeContext } from "./theme-context";
export type { ThemeContextValue } from "./theme-context";
export { sysTheme, SYS_BRAND, SYS_INK } from "./theme";
export { DataTable } from "./DataTable";
export type { DataTableProps, DataTableColumn } from "./DataTable";
export { useForm } from "./form";
export type { UseFormReturnType } from "./form";
export { RichEditor, extractMentions } from "./components/forms/RichEditor";
export { CommitteeCard } from "./components/domain/Committee";
export type { CommitteeProps } from "./components/domain/Committee";
export { EventCard } from "./components/domain/Event";
export type { EventProps } from "./components/domain/Event";
export { MemberProfile } from "./components/domain/Member";
export type { MemberProps } from "./components/domain/Member";
export { TaskBoard } from "./components/domain/TaskBoard";
export type { TaskBoardProps, Task } from "./components/domain/TaskBoard";
export { PointsLedger, PointsBadge } from "./components/domain/Points";
export { PartnershipCard, PartnershipRequestForm } from "./components/domain/Partnership";
export type { PartnershipProps, PartnershipRequestFormProps } from "./components/domain/Partnership";
export { CoursePlayer } from "./components/domain/CoursePlayer";
export type { CoursePlayerProps, Lesson } from "./components/domain/CoursePlayer";
export { RoleManager } from "./components/domain/RoleManager";
export type { RoleManagerProps, Role } from "./components/domain/RoleManager";
export { PerformanceChart } from "./components/domain/PerformanceChart";
export type { PerformanceChartProps } from "./components/domain/PerformanceChart";
export { ContentImporter } from "./components/domain/ContentImporter";
export type { ContentImporterProps } from "./components/domain/ContentImporter";
export { AuditLog } from "./components/domain/AuditLog";
export type { AuditLogProps, AuditEntry } from "./components/domain/AuditLog";
export { SettingsPage } from "./components/domain/SettingsPage";
export type { SettingsPageProps } from "./components/domain/SettingsPage";
export type { PointsLedgerProps, PointsEntry } from "./components/domain/Points";
export { CourseCard } from "./components/domain/Course";
export type { CourseProps } from "./components/domain/Course";
export { MediaLibrary } from "./components/domain/Media";
export type { MediaLibraryProps, MediaItem } from "./components/domain/Media";
export { NotificationBell } from "./components/domain/Notification";
export type { NotificationBellProps, Notification } from "./components/domain/Notification";
export { AdminPanel } from "./components/admin/AdminPanel";
export type { AdminPanelProps, AdminUser } from "./components/admin/AdminPanel";
export type { RichEditorProps, MentionUser } from "./components/forms/RichEditor";
export { VolunteerForm } from "./components/forms/VolunteerForm";
export type { VolunteerFormProps, VolunteerValues, VolunteerMode } from "./components/forms/VolunteerForm";
// المكوّنات الثقيلة (AdminPanel, CoursePlayer, VolunteerForm, ...) لها نقاط دخول
// مستقلة حتى لا تدخل الحزمة الأساسية: @sys/react/volunteer-form مثلًا.

export { toast, notifications } from "./notifications";
export type { ToastOptions } from "./notifications";
// الرسوم البيانية (@mantine/charts + recharts) ثقيلة ولا تُستخدم في كل الصفحات.
// تُستورد من المسارات الداخلية عند الحاجة بدل تحميلها مع الحزمة الأساسية.

export { configureUILocalization } from "./localization";
