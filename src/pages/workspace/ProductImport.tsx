import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Upload, FileText, Download, AlertCircle, CheckCircle, ArrowLeft, ArrowRight, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type ImportStep = 'upload' | 'mapping' | 'preview' | 'importing' | 'complete';

interface CSVRow {
  [key: string]: string;
}

const sampleCSVData: CSVRow[] = [
  { name: 'Blue Cotton T-Shirt', sku: 'BLU-COT-001', price: '29.99', category: 'Apparel', status: 'active', description: 'Soft cotton t-shirt in blue' },
  { name: 'Red Running Shoes', sku: 'RED-RUN-002', price: '89.99', category: 'Footwear', status: 'draft', description: 'Lightweight running shoes' },
  { name: 'Black Leather Belt', sku: 'BLK-LTH-003', price: '45.00', category: 'Accessories', status: 'active', description: 'Premium leather belt' },
  { name: 'White Sneakers', sku: 'WHT-SNK-004', price: '79.99', category: 'Footwear', status: 'active', description: 'Classic white sneakers' },
  { name: 'Navy Polo Shirt', sku: 'NAV-POL-005', price: '39.99', category: 'Apparel', status: 'draft', description: 'Comfortable polo shirt' },
];

const systemFields = [
  { key: 'name', label: 'Product Name', required: true },
  { key: 'sku', label: 'SKU', required: true },
  { key: 'slug', label: 'Slug', required: false },
  { key: 'description', label: 'Description', required: false },
  { key: 'shortDescription', label: 'Short Description', required: false },
  { key: 'price', label: 'Price', required: false },
  { key: 'compareAtPrice', label: 'Compare At Price', required: false },
  { key: 'costPrice', label: 'Cost Price', required: false },
  { key: 'category', label: 'Category', required: false },
  { key: 'status', label: 'Status', required: false },
  { key: 'tags', label: 'Tags', required: false },
  { key: 'barcode', label: 'Barcode', required: false },
  { key: 'weight', label: 'Weight', required: false },
];

export default function ProductImport() {
  const { currentWorkspace } = useAuth();
  const navigate = useNavigate();
  const slug = currentWorkspace?.slug || '';

  const [step, setStep] = useState<ImportStep>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [csvData, setCsvData] = useState<CSVRow[]>([]);
  const [fieldMapping, setFieldMapping] = useState<Record<string, string>>({});
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [importProgress, setImportProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  // Simulate file parsing
  const handleFileSelect = useCallback((selectedFile: File) => {
    setFile(selectedFile);
    // Simulate parsing CSV
    const headers = Object.keys(sampleCSVData[0]);
    setCsvHeaders(headers);
    setCsvData(sampleCSVData);
    
    // Auto-map matching fields
    const autoMapping: Record<string, string> = {};
    headers.forEach(header => {
      const match = systemFields.find(f => 
        f.key.toLowerCase() === header.toLowerCase() ||
        f.label.toLowerCase() === header.toLowerCase()
      );
      if (match) autoMapping[header] = match.key;
    });
    setFieldMapping(autoMapping);
    setSelectedRows(new Set(sampleCSVData.map((_, i) => i)));
    setStep('mapping');
  }, []);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const startImport = () => {
    setStep('importing');
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setStep('complete'), 500);
      }
      setImportProgress(progress);
    }, 300);
  };

  const toggleRow = (index: number) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedRows(newSelected);
  };

  const toggleAll = () => {
    if (selectedRows.size === csvData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(csvData.map((_, i) => i)));
    }
  };

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate(`/w/${slug}/products`)}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-xl font-semibold">Import Products</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Upload a CSV file to bulk import products
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2 mb-8">
        {['upload', 'mapping', 'preview', 'importing'].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
              step === s ? "bg-primary text-primary-foreground" :
              ['mapping', 'preview', 'importing', 'complete'].indexOf(step) > i ? "bg-primary text-primary-foreground" :
              "bg-muted text-muted-foreground"
            )}>
              {['mapping', 'preview', 'importing', 'complete'].indexOf(step) > i ? (
                <CheckCircle className="h-4 w-4" />
              ) : i + 1}
            </div>
            <span className={cn(
              "text-sm capitalize",
              step === s ? "text-foreground font-medium" : "text-muted-foreground"
            )}>
              {s === 'importing' ? 'Import' : s}
            </span>
            {i < 3 && <div className="w-12 h-px bg-border" />}
          </div>
        ))}
      </div>

      {/* Step 1: Upload */}
      {step === 'upload' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Upload CSV File</CardTitle>
              <CardDescription>
                Upload a CSV file containing your product data. The first row should contain column headers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={cn(
                  "border-2 border-dashed rounded-lg p-12 text-center transition-colors",
                  dragActive ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground"
                )}
              >
                <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-2">
                  Drag and drop your CSV file here, or
                </p>
                <label>
                  <input
                    type="file"
                    accept=".csv"
                    className="hidden"
                    onChange={handleFileInput}
                  />
                  <Button variant="outline" size="sm" asChild>
                    <span className="cursor-pointer">Browse Files</span>
                  </Button>
                </label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Download Template</CardTitle>
              <CardDescription>
                Use our template to ensure your data is formatted correctly.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-1.5" />
                Download CSV Template
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Step 2: Mapping */}
      {step === 'mapping' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Map Fields</CardTitle>
                  <CardDescription>
                    Match your CSV columns to product fields
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  {file?.name}
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { setFile(null); setStep('upload'); }}>
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {csvHeaders.map(header => (
                  <div key={header} className="flex items-center gap-4">
                    <div className="w-40 text-sm font-medium">{header}</div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    <Select
                      value={fieldMapping[header] || ''}
                      onValueChange={val => setFieldMapping(prev => ({ ...prev, [header]: val }))}
                    >
                      <SelectTrigger className="w-56">
                        <SelectValue placeholder="Select field..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="__skip">— Skip this column —</SelectItem>
                        {systemFields.map(f => (
                          <SelectItem key={f.key} value={f.key}>
                            {f.label} {f.required && <span className="text-destructive">*</span>}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {systemFields.find(f => f.key === fieldMapping[header])?.required && (
                      <Badge variant="secondary" className="text-xs">Required</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => { setFile(null); setStep('upload'); }}>
              Back
            </Button>
            <Button onClick={() => setStep('preview')}>
              Continue to Preview
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Preview */}
      {step === 'preview' && (
        <div className="space-y-6">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Review the data below. {selectedRows.size} of {csvData.length} rows will be imported.
            </AlertDescription>
          </Alert>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Preview Data</CardTitle>
              <CardDescription>
                Select which rows to import
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-10">
                        <Checkbox
                          checked={selectedRows.size === csvData.length}
                          onCheckedChange={toggleAll}
                        />
                      </TableHead>
                      {csvHeaders.filter(h => fieldMapping[h] && fieldMapping[h] !== '__skip').map(header => (
                        <TableHead key={header}>
                          <div className="text-xs">
                            <div className="font-medium">{systemFields.find(f => f.key === fieldMapping[header])?.label}</div>
                            <div className="text-muted-foreground font-normal">{header}</div>
                          </div>
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {csvData.map((row, i) => (
                      <TableRow key={i} className={cn(!selectedRows.has(i) && "opacity-50")}>
                        <TableCell>
                          <Checkbox
                            checked={selectedRows.has(i)}
                            onCheckedChange={() => toggleRow(i)}
                          />
                        </TableCell>
                        {csvHeaders.filter(h => fieldMapping[h] && fieldMapping[h] !== '__skip').map(header => (
                          <TableCell key={header} className="text-sm">
                            {row[header]}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep('mapping')}>
              Back
            </Button>
            <Button onClick={startImport} disabled={selectedRows.size === 0}>
              Import {selectedRows.size} Products
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Importing */}
      {step === 'importing' && (
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-8 pb-8 text-center">
            <Loader2 className="h-10 w-10 mx-auto text-primary animate-spin mb-4" />
            <h3 className="text-lg font-semibold mb-2">Importing Products...</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Please wait while we process your file.
            </p>
            <Progress value={importProgress} className="h-2 mb-2" />
            <p className="text-sm text-muted-foreground">{Math.round(importProgress)}% complete</p>
          </CardContent>
        </Card>
      )}

      {/* Step 5: Complete */}
      {step === 'complete' && (
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-6 w-6 text-success" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Import Complete!</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Successfully imported {selectedRows.size} products.
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={() => navigate(`/w/${slug}/jobs`)}>
                View Jobs
              </Button>
              <Button onClick={() => navigate(`/w/${slug}/products`)}>
                View Products
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
