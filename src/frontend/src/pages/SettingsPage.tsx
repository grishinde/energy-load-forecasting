import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useModelSettings, useUpdateModelSettings } from "@/hooks/useQueries";
import { Loader2, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function SettingsPage() {
  const { data: settings, isLoading } = useModelSettings();
  const { mutate: updateSettings, isPending } = useUpdateModelSettings();

  const [lstmEpochs, setLstmEpochs] = useState(100);
  const [batchSize, setBatchSize] = useState("32");
  const [xgboostDepth, setXgboostDepth] = useState(6);
  const [learningRate, setLearningRate] = useState("0.001");
  const [refreshRate, setRefreshRate] = useState(30);
  const [apiUrl, setApiUrl] = useState("https://api.energyai.local/v1");
  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    if (settings) {
      setLstmEpochs(Number(settings.lstmEpochs));
      setBatchSize(String(settings.batchSize));
      setXgboostDepth(Number(settings.xgboostMaxDepth));
      setLearningRate(settings.learningRate);
      setRefreshRate(Number(settings.refreshRate));
    }
  }, [settings]);

  const handleSave = () => {
    updateSettings(
      {
        lstmEpochs: BigInt(lstmEpochs),
        batchSize: BigInt(Number(batchSize)),
        xgboostMaxDepth: BigInt(xgboostDepth),
        learningRate,
        refreshRate: BigInt(refreshRate),
      },
      {
        onSuccess: () => toast.success("Settings saved successfully"),
        onError: () => toast.error("Failed to save settings"),
      },
    );
  };

  const sectionClass = "rounded-xl p-5 space-y-5";
  const sectionStyle = {
    background: "#151C26",
    border: "1px solid rgba(255,255,255,0.06)",
  };
  const labelStyle = { color: "#9AA7B6" };
  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#E9EEF6",
  };

  if (isLoading) {
    return (
      <div
        data-ocid="settings.loading_state"
        className="flex items-center justify-center h-48"
        style={{ color: "#9AA7B6" }}
      >
        <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading settings...
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h2 className="text-xl font-bold" style={{ color: "#E9EEF6" }}>
          Settings
        </h2>
        <p className="text-sm" style={{ color: "#9AA7B6" }}>
          Configure model parameters and system preferences
        </p>
      </div>

      {/* Model params */}
      <div
        className={sectionClass}
        style={sectionStyle}
        data-ocid="settings.model.panel"
      >
        <h3 className="text-sm font-semibold" style={{ color: "#E9EEF6" }}>
          Model Parameters
        </h3>

        <div>
          <div className="flex items-center justify-between mb-2">
            <Label className="text-xs" style={labelStyle}>
              LSTM Epochs
            </Label>
            <span
              className="text-sm font-semibold"
              style={{ color: "#22D3EE" }}
            >
              {lstmEpochs}
            </span>
          </div>
          <Slider
            data-ocid="settings.lstm_epochs.input"
            min={10}
            max={200}
            step={10}
            value={[lstmEpochs]}
            onValueChange={([v]) => setLstmEpochs(v)}
            className="w-full"
          />
          <div
            className="flex justify-between text-xs mt-1"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            <span>10</span>
            <span>200</span>
          </div>
        </div>

        <div>
          <Label className="text-xs mb-2 block" style={labelStyle}>
            Batch Size
          </Label>
          <Select value={batchSize} onValueChange={setBatchSize}>
            <SelectTrigger
              data-ocid="settings.batch_size.select"
              className="h-10"
              style={inputStyle}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["16", "32", "64", "128"].map((v) => (
                <SelectItem key={v} value={v}>
                  {v}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <Label className="text-xs" style={labelStyle}>
              XGBoost Max Depth
            </Label>
            <span
              className="text-sm font-semibold"
              style={{ color: "#22D3EE" }}
            >
              {xgboostDepth}
            </span>
          </div>
          <Slider
            data-ocid="settings.xgboost_depth.input"
            min={3}
            max={10}
            step={1}
            value={[xgboostDepth]}
            onValueChange={([v]) => setXgboostDepth(v)}
            className="w-full"
          />
          <div
            className="flex justify-between text-xs mt-1"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            <span>3</span>
            <span>10</span>
          </div>
        </div>

        <div>
          <Label className="text-xs mb-2 block" style={labelStyle}>
            Learning Rate
          </Label>
          <Input
            data-ocid="settings.learning_rate.input"
            value={learningRate}
            onChange={(e) => setLearningRate(e.target.value)}
            className="h-10"
            style={inputStyle}
            placeholder="0.001"
          />
        </div>
      </div>

      {/* Refresh rate */}
      <div
        className={sectionClass}
        style={sectionStyle}
        data-ocid="settings.refresh.panel"
      >
        <h3 className="text-sm font-semibold" style={{ color: "#E9EEF6" }}>
          Data Refresh
        </h3>
        <div>
          <div className="flex items-center justify-between mb-2">
            <Label className="text-xs" style={labelStyle}>
              Refresh Rate
            </Label>
            <span
              className="text-sm font-semibold"
              style={{ color: "#22D3EE" }}
            >
              {refreshRate}s
            </span>
          </div>
          <Slider
            data-ocid="settings.refresh_rate.input"
            min={5}
            max={60}
            step={5}
            value={[refreshRate]}
            onValueChange={([v]) => setRefreshRate(v)}
            className="w-full"
          />
          <div
            className="flex justify-between text-xs mt-1"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            <span>5s</span>
            <span>60s</span>
          </div>
        </div>
      </div>

      {/* API config */}
      <div
        className={sectionClass}
        style={sectionStyle}
        data-ocid="settings.api.panel"
      >
        <h3 className="text-sm font-semibold" style={{ color: "#E9EEF6" }}>
          API Configuration
        </h3>
        <div>
          <Label className="text-xs mb-2 block" style={labelStyle}>
            API Endpoint URL
          </Label>
          <Input
            data-ocid="settings.api_url.input"
            value={apiUrl}
            onChange={(e) => setApiUrl(e.target.value)}
            className="h-10"
            style={inputStyle}
          />
        </div>
        <div>
          <Label className="text-xs mb-2 block" style={labelStyle}>
            API Key
          </Label>
          <Input
            data-ocid="settings.api_key.input"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="h-10"
            placeholder="Enter API key..."
            style={inputStyle}
          />
        </div>
      </div>

      <Button
        data-ocid="settings.save_button"
        onClick={handleSave}
        disabled={isPending}
        className="h-11 px-8 font-semibold"
        style={{
          background: "linear-gradient(135deg, #22D3EE, #3B82F6)",
          color: "#0B0F14",
          border: "none",
        }}
      >
        {isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin mr-2" /> Saving...
          </>
        ) : (
          <>
            <Save className="w-4 h-4 mr-2" /> Save Settings
          </>
        )}
      </Button>
    </div>
  );
}
