package com.itxinfei.crm.common.utils;

import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;
import java.util.List;

public class LogPrint {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(LogPrint.class);

    public static void print(List<String> list,String path){
        try {
            BufferedWriter bw = new BufferedWriter(new FileWriter(path,true));
            for (String s : list) {
                bw.write(s);//输出日志
                bw.newLine();//换行
            }
            bw.newLine();//换行
            bw.close();
        } catch (IOException e) {
            log.error("写入日志文件失败, path={}", path, e);
        }
    }
}
