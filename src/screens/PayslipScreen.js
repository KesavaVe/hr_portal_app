import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  TextInput,
  Modal,
  Animated,
  ActivityIndicator 
} from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";
import RNFS from "react-native-fs";
import FileViewer from "react-native-file-viewer";
import { PermissionsAndroid } from "react-native";
import { payslispAPI } from "../api/AuthService";
async function requestStoragePermission() {
  const granted = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
    {
      title: "Storage Permission Required",
      message: "Allow this app to download Payslip files.",
      buttonPositive: "Allow",
    }
  );
  return granted === PermissionsAndroid.RESULTS.GRANTED;
}

export default function PayslipScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState("ALL");
  const [expandedId, setExpandedId] = useState(null);
  const [payslips, setPayslips] = useState([]);
  const [loading, setLoading] = useState(true); // Add loading state
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const limit = 10;


  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    fetchPayroll();
  }, []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim]);


  const fetchPayroll = async () => {
    if (!hasMore) return;

    try {
      setLoading(true);

      const result = await payslispAPI(limit, offset);
      console.log("Payroll API Result:", result);

      if (result.status && Array.isArray(result.records)) {
        const newMapped = result.records.map((item) => ({
          id: item.payroll_id,
          month: `${item.pay_month} ${item.pay_year}`,
          year: Number(item.pay_year),
          salary: `₹ ${item.net_salary}`,
          breakdown: {
            basic: `₹ ${item.basic_salary}`,
            hra: `₹ ${item.hra}`,
            da: `₹ ${item.da}`,
            ta: `₹ ${item.ta}`,
            deduction: `₹ ${item.deductions}`,
            net: `₹ ${item.net_salary}`,
          },
        }));

        setPayslips((prev) => [...prev, ...newMapped]);

        if (newMapped.length < limit) {
          setHasMore(false); // No more pages
        } else {
          setOffset((prev) => prev + limit);
        }
      }
    } catch (error) {
      console.log("Pagination Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const years = useMemo(
    () => Array.from(new Set(payslips.map((item) => item.year))),
    [payslips]
  );

  const filteredData = useMemo(() => {
    return payslips.filter((item) => {
      const matchSearch =
        item.month.toLowerCase().includes(search.toLowerCase()) ||
        String(item.year).includes(search);
      const matchYear =
        selectedYear === "ALL" ? true : item.year === selectedYear;
      return matchSearch && matchYear;
    });
  }, [search, selectedYear, payslips]);

  const handleDownload = async (item) => {
    const hasPermission = await requestStoragePermission();
    if (!hasPermission) return;

    try {
      const fileName = `${item.id}-payslip.pdf`;
      const path = `${RNFS.DownloadDirectoryPath}/${fileName}`;

      const downloadUrl = `https://portalapp.info/apis/Payroll/download/${item.id}`;

      console.log("Downloading:", downloadUrl);

      const result = await RNFS.downloadFile({
        fromUrl: downloadUrl,
        toFile: path,
      }).promise;

      if (result.statusCode === 200) {
        await FileViewer.open(path);
      } else {
        console.log("Download failed:", result);
      }

    } catch (e) {
      console.log("PDF Error:", e);
    }
  };

  const renderPayslip = ({ item }) => {
    const isExpanded = expandedId === item.id;
    return (
      <Animated.View
        style={[
          styles.card,
          {
            opacity: fadeAnim,
            transform: [{ translateY: translateAnim }],
          },
        ]}
      >
        <View style={styles.cardHeaderRow}>
          <View>
            <Text style={styles.month}>{item.month}</Text>
            <Text style={styles.salary}>{item.salary}</Text>
          </View>

          <View style={{ alignItems: "flex-end" }}>
            <TouchableOpacity
              style={styles.expandBtn}
              onPress={() => setExpandedId(isExpanded ? null : item.id)}
            >
              <Text style={styles.expandText}>
                {isExpanded ? "Hide Details" : "View Details"}
              </Text>
              <Icon
                name={isExpanded ? "keyboard-arrow-up" : "keyboard-arrow-down"}
                size={22}
                color="#1976D2"
              />
            </TouchableOpacity>

            <View style={{ flexDirection: "row", marginTop: 8 }}>
              <TouchableOpacity
                style={styles.smallIconBtn}
                onPress={() => handleDownload(item)}
              >
                <Icon name="file-download" size={20} color="#1976D2" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {isExpanded && (
          <View style={styles.breakdownContainer}>
            <Text style={styles.breakdownTitle}>Breakdown</Text>

            <DetailRow label="Basic Salary" value={item.breakdown.basic} />
            <DetailRow label="HRA" value={item.breakdown.hra} />
            <DetailRow label="DA" value={item.breakdown.da} />
            <DetailRow label="TA" value={item.breakdown.ta} />

            <View style={styles.breakdownDivider} />

            <DetailRow
              label="Net Pay"
              value={item.breakdown.net}
              styleValue={{ color: "#388E3C", fontWeight: "bold" }}
            />
          </View>
        )}
      </Animated.View>
    );
  };

  const DetailRow = ({ label, value, styleValue }) => (
    <View style={styles.breakdownRow}>
      <Text style={styles.breakdownLabel}>{label}</Text>
      <Text style={[styles.breakdownValue, styleValue]}>{value}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader title="Payslips" onMenuPress={() => navigation.openDrawer()} />

      <View style={{ padding: 16, flex: 1 }}>
        <View style={styles.topRow}>
          <View style={styles.searchContainer}>
            <Icon name="search" size={20} color="#999" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search month or year..."
              value={search}
              onChangeText={setSearch}
            />
          </View>
        </View>

        <View style={styles.yearRow}>
          <FilterPill text="All" active={selectedYear === "ALL"} onPress={() => setSelectedYear("ALL")} />

          {years.map((year) => (
            <FilterPill
              key={year}
              text={year}
              active={selectedYear === year}
              onPress={() => setSelectedYear(year)}
            />
          ))}
        </View>

       <Text style={styles.sectionTitle}>Your Payslips</Text>

          {loading ? (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
              <ActivityIndicator size="large" color="#007bff" />
            </View>
          ) : (
            <FlatList
            data={filteredData}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderPayslip}
            contentContainerStyle={{ paddingBottom: 20 }}
            
            onEndReached={fetchPayroll}
            onEndReachedThreshold={0.2}

            ListFooterComponent={
              loading && payslips.length > 0 ? (
                <ActivityIndicator size="small" color="#1976D2" style={{ marginVertical: 10 }} />
              ) : null
            }
          />

          )}

      </View>
    </View>
  );
}

const FilterPill = ({ text, active, onPress }) => (
  <TouchableOpacity
    style={[styles.yearPill, active && styles.yearPillActive]}
    onPress={onPress}
  >
    <Text style={[styles.yearText, active && styles.yearTextActive]}>
      {text}
    </Text>
  </TouchableOpacity>
);


const styles = StyleSheet.create({
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: "center",
    elevation: 2,
  },
  searchInput: {
    marginLeft: 6,
    flex: 1,
    height: 36,
    color: "#333",
  },
  downloadAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1976D2",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    marginLeft: 8,
  },
  downloadAllText: {
    color: "#fff",
    marginLeft: 4,
    fontSize: 12,
    fontWeight: "600",
  },

  yearRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  yearPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#bbb",
    marginRight: 8,
    backgroundColor: "#fff",
  },
  yearPillActive: {
    backgroundColor: "#1976D2",
    borderColor: "#1976D2",
  },
  yearText: {
    fontSize: 12,
    color: "#555",
  },
  yearTextActive: {
    color: "#fff",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
    marginBottom: 10,
    color: "#333",
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
   marginBottom: 12,
    elevation: 3,
    shadowColor: "#000",
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  month: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1976D2",
  },
  salary: {
    marginTop: 4,
    fontSize: 15,
    color: "#444",
  },
  expandBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  expandText: {
    color: "#1976D2",
    fontSize: 13,
    marginRight: 2,
  },
  smallIconBtn: {
    backgroundColor: "#EAF2FF",
    padding: 6,
    borderRadius: 8,
  },

  breakdownContainer: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  breakdownTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
  },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 3,
  },
  breakdownLabel: {
    fontSize: 13,
    color: "#555",
  },
  breakdownValue: {
    fontSize: 13,
    color: "#333",
  },
  breakdownDivider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 6,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  modalBody: {
    alignItems: "center",
    marginBottom: 16,
  },
  modalText: {
    marginTop: 10,
    fontSize: 13,
    color: "#555",
    textAlign: "center",
  },
  modalCloseBtn: {
    backgroundColor: "#1976D2",
    paddingVertical: 10,
    borderRadius: 10,
  },
  modalCloseText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
});
